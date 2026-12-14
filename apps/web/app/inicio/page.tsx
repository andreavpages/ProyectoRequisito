import type { Metadata } from 'next';
import { PillarGrid } from '@/components/landing/PillarGrid';
import { WelcomeHero } from '@/components/landing/WelcomeHero';
import { AppHeader } from '@/components/layout/AppHeader';
import { PageShell } from '@/components/layout/PageShell';
import { PrimaryNav } from '@/components/layout/PrimaryNav';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { getAppContent } from '@/lib/api';

export const metadata: Metadata = {
  title: 'Inicio',
  robots: { index: false, follow: false },
};

/**
 * Interfaz posterior al login.
 *
 * Provisional: todavía no hay autenticación, así que esta ruta es accesible
 * de forma directa. Cuando exista sesión, debe quedar protegida y el usuario
 * tendrá que venir de la API, no de datos de demostración.
 */
export default async function InicioPage() {
  const { content, source } = await getAppContent();

  return (
    <PageShell
      source={source}
      header={<AppHeader brand={content.brand} user={content.user} />}
      nav={<PrimaryNav items={content.nav} privacyBadge={content.privacyBadge} />}
      footer={<SiteFooter footer={content.footer} />}
    >
      <WelcomeHero hero={content.hero} />
      <PillarGrid pillars={content.pillars} />
    </PageShell>
  );
}
