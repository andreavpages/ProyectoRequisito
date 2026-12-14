import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { loginAction } from './actions';
import { LoginForm } from '@/components/auth/LoginForm';

export const metadata: Metadata = {
  title: 'Iniciar sesión',
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-gutter-lg bg-surface px-gutter-lg py-gutter-xl">
      <Link
        href="/"
        className="font-label text-label-sm text-on-surface-variant transition-colors hover:text-accent focus-visible:outline-offset-4"
      >
        ← Volver al inicio
      </Link>

      <section
        aria-labelledby="login-titulo"
        className="w-full max-w-md rounded-md border border-outline-variant bg-surface-card p-gutter-lg"
      >
        <header className="mb-gutter-lg flex items-center gap-gutter-sm">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary">
            <Image
              src="/images/ponslink-logo.svg"
              alt=""
              width={32}
              height={16}
              unoptimized
              loading="eager"
            />
          </span>
          <div className="flex flex-col">
            <h1 id="login-titulo" className="font-headline text-headline-md text-primary">
              SmartIuris
            </h1>
            <p className="font-body text-label-sm text-on-surface-variant">
              Accede a tu ecosistema LegalTech
            </p>
          </div>
        </header>

        <LoginForm action={loginAction} />
      </section>

      <p className="max-w-md text-center font-body text-label-sm text-on-surface-variant">
        Al continuar aceptas el uso responsable de las herramientas y la
        verificación de fuentes en tus trabajos jurídicos.
      </p>
    </main>
  );
}
