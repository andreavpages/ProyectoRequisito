#!/usr/bin/env node
/**
 * Comprobación previa de puertos antes de `npm run dev`.
 *
 * Evita el error críptico `EADDRINUSE` cuando ya hay otro proceso
 * (otra terminal, Docker, una sesión anterior) usando el 3000 o el 4000.
 *
 * Uso: node scripts/check-ports.mjs [puertos...]
 *   - Por defecto revisa 3000 (web) y 4000 (api).
 *   - SKIP_PORT_CHECK=1 omite la comprobación.
 */
import net from 'node:net';

const DEFAULT_PORTS = [3000, 4000];
const PORT_LABELS = { 3000: 'web (Next.js)', 4000: 'api (Express)' };
const TIMEOUT_MS = 500;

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
}
console.error('');
console.error('  Suele ser porque ya tienes otra terminal con `npm run dev` abierta');
console.error('o porque una ejecución anterior dejó un proceso vivo.');
console.error('');
console.error('  Para liberarlos automáticamente:');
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
