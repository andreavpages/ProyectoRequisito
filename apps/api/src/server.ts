import { createApp } from './app';
import { config } from './config';

const app = createApp();
const server = app.listen(config.port, () => {
  console.log(`[api] ${config.serviceName} v${config.version} (${config.env})`);
  console.log(`[api] escuchando en http://localhost:${config.port}`);
  console.log(`[api] CORS permitido para: ${config.corsOrigins.join(', ')}`);
});

server.on('error', (error: NodeJS.ErrnoException) => {
  if (error.code === 'EADDRINUSE') {
    console.error(`[api] el puerto ${config.port} ya está en uso.`);
  } else {
    console.error('[api] no se pudo iniciar el servidor:', error);
  }
  process.exitCode = 1;
});

function shutdown(signal: NodeJS.Signals): void {
  console.log(`\n[api] ${signal} recibido, cerrando servidor...`);
  server.close(() => process.exit(0));
  setTimeout(() => process.exit(1), 5_000).unref();
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
