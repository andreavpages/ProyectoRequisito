const DEFAULT_PORT = 4000;
const DEFAULT_CORS_ORIGIN = 'http://localhost:3000';

function parsePort(raw: string | undefined, fallback: number): number {
  const port = Number(raw);
  const isValid = Number.isInteger(port) && port > 0 && port < 65_536;
  return isValid ? port : fallback;
}

function parseOrigins(raw: string | undefined): string[] {
  const origins = (raw ?? DEFAULT_CORS_ORIGIN)
    .split(',')
    .map((origin) => origin.trim())
    .filter((origin) => origin.length > 0);

  return origins.length > 0 ? origins : [DEFAULT_CORS_ORIGIN];
}

export const config = {
  env: process.env.NODE_ENV ?? 'development',
  port: parsePort(process.env.PORT, DEFAULT_PORT),
  corsOrigins: parseOrigins(process.env.CORS_ORIGIN),
  serviceName: 'smart-iuris-api',
  version: '0.1.0',
} as const;

export const isProduction = config.env === 'production';
