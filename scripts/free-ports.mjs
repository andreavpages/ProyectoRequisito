#!/usr/bin/env node
/**
 * Libera los puertos del proyecto cerrando procesos Node huérfanos.
 *
 * Sirve para cuando un `npm run dev` anterior se cortó mal y dejó el backend
 * (o el frontend) vivo, ocupando el puerto. Solo cierra procesos que sean
 * Node: si el puerto lo ocupa otra cosa, avisa y no lo toca.
 *
 * Uso: node scripts/free-ports.mjs [puertos...]
 *   - Por defecto revisa 3000 (web) y 4000 (api).
 */
import { execFileSync } from 'node:child_process';
import process from 'node:process';

const DEFAULT_PORTS = [3000, 4000];
const PORT_LABELS = { 3000: 'web (Next.js)', 4000: 'api (Express)' };

const requested = process.argv.slice(2).map(Number).filter(Number.isInteger);
const targetPorts = requested.length > 0 ? requested : DEFAULT_PORTS;

/** Espera síncrona (la consola se lee de forma secuencial). */
function sleep(ms) {
  Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
}

function dedupe(entries) {
  const seen = new Set();
  return entries.filter(({ port, pid }) => {
    const key = `${port}:${pid}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function findListeners() {
  const results = [];

  if (process.platform === 'win32') {
    let output = '';
    try {
      output = execFileSync('netstat', ['-ano', '-p', 'tcp'], { encoding: 'utf8' });
    } catch {
      return results;
    }

    for (const line of output.split(/\r?\n/)) {
      const match = line.trim().match(/^TCP\s+\S+:(\d+)\s+\S+\s+LISTENING\s+(\d+)$/i);
      if (!match) continue;

      const port = Number(match[1]);
      const pid = Number(match[2]);
      if (targetPorts.includes(port)) results.push({ port, pid });
    }
  } else {
    for (const port of targetPorts) {
      try {
        const output = execFileSync('lsof', ['-ti', `tcp:${port}`, '-sTCP:LISTEN'], {
          encoding: 'utf8',
          stdio: ['ignore', 'pipe', 'ignore'],
        });
        for (const pid of output.split(/\s+/).filter(Boolean)) {
          results.push({ port, pid: Number(pid) });
        }
      } catch {
        // Sin oyentes en ese puerto.
      }
    }
  }

  return dedupe(results);
}

function processName(pid) {
  try {
    if (process.platform === 'win32') {
      const output = execFileSync('tasklist', ['/FI', `PID eq ${pid}`, '/FO', 'CSV', '/NH'], {
        encoding: 'utf8',
      });
      const match = output.match(/"([^"]+)"/);
      return match ? match[1].toLowerCase() : '';
    }
    return execFileSync('ps', ['-p', String(pid), '-o', 'comm='], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    })
      .trim()
      .toLowerCase();
  } catch {
    return '';
  }
}

const listeners = findListeners();

if (listeners.length === 0) {
  console.log(`Nada que liberar: los puertos ${targetPorts.join(' y ')} están libres.`);
  process.exit(0);
}

console.log('');
let killed = 0;
let skipped = 0;

for (const { port, pid } of listeners) {
  const name = processName(pid);
  const label = PORT_LABELS[port] ?? 'servicio';
  const isNode = name.includes('node');

  if (!isNode) {
    console.warn(
      `  • Puerto ${port} (${label}) — PID ${pid} (${name || 'desconocido'}): ` +
        'no se cierra porque no es un proceso Node.',
    );
    skipped += 1;
    continue;
  }

  try {
    process.kill(pid, 'SIGKILL');
    console.log(`  • Puerto ${port} (${label}) — PID ${pid} (${name}) cerrado.`);
    killed += 1;
  } catch (error) {
    console.warn(`  • Puerto ${port} (${label}) — PID ${pid}: no se pudo cerrar (${error.message}).`);
    skipped += 1;
  }
}

sleep(1_000);

const remaining = findListeners();
console.log('');

if (remaining.length === 0) {
  console.log(
    killed > 0
      ? `Listo: los puertos ${targetPorts.join(' y ')} quedaron libres. Ya puedes ejecutar "npm run dev".`
      : `Los puertos ${targetPorts.join(' y ')} quedaron libres.`,
  );
  process.exit(0);
}

console.warn(
  `Siguen ocupados: ${remaining.map(({ port, pid }) => `${port} (PID ${pid})`).join(', ')}.`,
);
if (skipped > 0) {
  console.warn('Los procesos que no son Node debes cerrarlos tú (o cambiar el puerto en la config).');
}
process.exit(1);
