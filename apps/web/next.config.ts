import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // El paquete compartido se publica como TypeScript fuente: Next lo transpila.
  transpilePackages: ['@smart-iuris/shared'],
};

export default nextConfig;
