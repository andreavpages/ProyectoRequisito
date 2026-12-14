import { AboutSection } from '@/components/landing/AboutSection';
import { FinalCtaSection } from '@/components/landing/FinalCtaSection';
import { HeroSection } from '@/components/landing/HeroSection';
import { OfferingsSection } from '@/components/landing/OfferingsSection';
import { PublicHeader } from '@/components/layout/PublicHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { DataSourceNotice } from '@/components/ui/DataSourceNotice';
import { getLandingContent } from '@/lib/api';

/**
 * Landing pública institucional: «Quiénes somos y qué ofrecemos».
 *
 * Es la primera interfaz del flujo. El botón «Ingresar» lleva a /login y,
 * desde ahí, a la interfaz de la aplicación (/inicio).
 */
export const revalidate = 60;

export default async function LandingPage() {
  const { content, source } = await getLandingContent();

  return (
    <div className="flex min-h-screen flex-col">
      <PublicHeader brand={content.brand} nav={content.nav} cta={content.headerCta} />

      <HeroSection hero={content.hero} principles={content.principles} />

      <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-section px-gutter-lg py-section md:px-gutter-xl">
        <AboutSection about={content.about} />
        <OfferingsSection offerings={content.offerings} />
        <FinalCtaSection finalCta={content.finalCta} />
      </main>

      <SiteFooter footer={content.footer} />
      <DataSourceNotice source={source} />
    </div>
  );
}
