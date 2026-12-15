import type { Metadata } from 'next';
import { ArquitecturaSection } from '@/components/hub/ArquitecturaSection';
import { HubHero } from '@/components/hub/HubHero';
import { ToolGrid } from '@/components/hub/ToolGrid';
import { AppShell } from '@/components/layout/AppShell';
import { EthicsNotice } from '@/components/ui/EthicsNotice';
import { getAppContent } from '@/lib/api';

export const metadata: Metadata = {
  title: 'Inicio',
  robots: { index: false, follow: false },
};

/**
 * Portal de entrada: las tres herramientas, en el orden del flujo de valor.
 * Sin login, sin usuario y sin funciones que la web no implementa.
 */
export default async function InicioPage() {
  const content = await getAppContent();

  return (
    <AppShell
      brand={content.brand}
      nav={content.nav}
      privacyNote={content.privacyNote}
      currentHref="/inicio"
      footer={content.footer}
    >
      <HubHero hub={content.hub} />
      <EthicsNotice text={content.hub.notice} />
      <ToolGrid cards={content.hub.cards} />
      <ArquitecturaSection />
    </AppShell>
  );
}
