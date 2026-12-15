#!/usr/bin/env node
/**
 * Comprobación previa de puertos antes de `npm run dev`.
 *
 * Evita el error críptico `EADDRINUSE` cuando ya hay otro proceso
 * (otra terminal, Docker, una sesión anterior) usando el 3000 o el 4000.
 * Cuando encuentra un puerto ocupado, muestra el PID y el comando del
 * proceso para que se identifique de inmediato.
 *
 * Uso: node scripts/check-ports.mjs [puertos...]
 *   - Por defecto revisa 3000 (web) y 4000 (api).
 *   - SKIP_PORT_CHECK=1 omite la comprobación.
 */
import { execFileSync } from 'node:child_process';
import net from 'node:net';
import process from 'node:process';

const DEFAULT_PORTS = [3000, 4000];
const PORT_LABELS = { 3000: 'web (Next.js)', 4000: 'api (Express)' };
const TIMEOUT_MS = 500;
const MAX_COMMAND_LENGTH = 140;

if (process.env.SKIP_PORT_CHECK === '1') {
  process.exit(0);
}

const ports = process.argv.slice(2).map(Number).filter(Number.isInteger);
const targetPorts = ports.length > 0 ? ports : DEFAULT_PORTS;

/** Resuelve `true` si alguien está aceptando conexiones en ese puerto. */
function isPortBusy(port) {
  return new Promise((resolve) => {
    const socket = net.connect({ port, host: '127.0.0.1' });

    const finish = (busy) => {
      socket.destroy();
      resolve(busy);
    };

    socket.setTimeout(TIMEOUT_MS);
    socket.once('connect', () => finish(true));
    socket.once('timeout', () => finish(false));
    socket.once('error', () => finish(false));
  });
}

/** PIDs que escuchan en el puerto (Windows: netstat, resto: lsof). */
function findListenerPids(port) {
  try {
    if (process.platform === 'win32') {
      const output = execFileSync('netstat', ['-ano', '-p', 'tcp'], { encoding: 'utf8' });
      const pids = new Set();

      for (const line of output.split(/\r?\n/)) {
        const match = line.trim().match(/^TCP\s+\S+:(\d+)\s+\S+\s+LISTENING\s+(\d+)$/i);
        if (match && Number(match[1]) === port) pids.add(Number(match[2]));
      }

      return [...pids];
    }

    const output = execFileSync('lsof', ['-ti', `tcp:${port}`, '-sTCP:LISTEN'], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    });

    return output.split(/\s+/).filter(Boolean).map(Number);
  } catch {
    return [];
  }
}

/** Nombre y línea de comando del proceso, sin lanzar si ya no existe. */
function describeProcess(pid) {
  try {
    if (process.platform === 'win32') {
      const command = execFileSync(
        'powershell',
        ['-NoProfile', '-Command', `(Get-CimInstance Win32_Process -Filter 'ProcessId = ${pid}').CommandLine`],
        { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] },
      ).trim();

      const list = execFileSync('tasklist', ['/FI', `PID eq ${pid}`, '/FO', 'CSV', '/NH'], {
        encoding: 'utf8',
        stdio: ['ignore', 'pipe', 'ignore'],
      });
      const name = (list.match(/"([^"]+)"/) ?? [])[1] ?? '';

      return { name, command };
    }

    const output = execFileSync('ps', ['-p', String(pid), '-o', 'comm=,args='], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
    const [name = '', ...rest] = output.split(/\s+/);

    return { name, command: rest.join(' ') };
  } catch {
    return { name: '', command: '' };
  }
}

function shortCommand(command) {
  if (command.length <= MAX_COMMAND_LENGTH) return command;
  return `${command.slice(0, MAX_COMMAND_LENGTH - 1)}…`;
}

const results = await Promise.all(
  targetPorts.map(async (port) => ({ port, busy: await isPortBusy(port) })),
);

const busyPorts = results.filter((result) => result.busy);

if (busyPorts.length === 0) {
  process.exit(0);
}

console.error('');
console.error('  No se puede iniciar: hay puertos ocupados.');
console.error('');
for (const { port } of busyPorts) {
  console.error(`  • Puerto ${port} — ${PORT_LABELS[port] ?? 'servicio'}`);

  for (const pid of findListenerPids(port)) {
    const { name, command } = describeProcess(pid);
    const detail = name ? `${name}${pid ? ` · PID ${pid}` : ''}` : `PID ${pid}`;
    console.error(`    ${detail}`);
    if (command) console.error(`    ${shortCommand(command)}`);
  }
}
console.error('');
console.error('  Suele ser una terminal anterior que sigue con `npm run dev`');
console.error('o un proceso que quedó vivo al cerrar la ventana.');
console.error('');
console.error('  Para liberarlos y arrancar de una vez:');
console.error('    npm run dev:fresh');
console.error('');
console.error('  Solo para liberarlos (sin arrancar):');
console.error('    npm run ports:free');
console.error('');
console.error('  Para hacerlo a mano en Windows:');
console.error('    netstat -ano | findstr :3000');
console.error('    taskkill /PID <PID> /F');
console.error('');
console.error('  En macOS/Linux:');
console.error('    lsof -i :3000');
console.error('    kill <PID>');
console.error('');
console.error('  Si solo quieres omitir esta comprobación: SKIP_PORT_CHECK=1');
console.error('');

process.exit(1);
