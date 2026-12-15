import type { Metadata, Viewport } from 'next';
import { Lato } from 'next/font/google';
import type { ReactNode } from 'react';
import './globals.css';

const lato = Lato({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-lato',
  display: 'swap',
});

const siteDescription =
  'SmartIuris, de Ponslink Software: portal que conecta a estudiantes de Derecho en Venezuela (UCV y UCAB) con IAJURISS para investigar, Logseq para organizar y el Curso Virtual LegalTech para formarse.';

export const metadata: Metadata = {
  title: {
    default: 'Portal LegalTech para el último año de Derecho — SmartIuris',
    template: '%s · SmartIuris',
  },
  description: siteDescription,
  applicationName: 'SmartIuris',
  authors: [{ name: 'Ponslink Software' }],
  keywords: [
    'LegalTech',
    'Derecho',
    'jurisprudencia',
    'TSJ',
    'clínicas jurídicas',
    'Venezuela',
  ],
  robots: { index: true, follow: true },
  openGraph: {
    type: 'website',
    locale: 'es_VE',
    siteName: 'SmartIuris',
    title: 'Portal LegalTech para el último año de Derecho — SmartIuris',
    description: siteDescription,
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#13273F',
};

export default function RootLayout({ children }: { readonly children: ReactNode }) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=block"
        />
      </head>
      <body className={`${lato.variable} bg-surface font-body text-on-surface antialiased`}>
        {children}
      </body>
    </html>
  );
}
