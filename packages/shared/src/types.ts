/**
 * Contrato de datos compartido entre la API (Express) y la web (Next.js).
 *
 * La web tiene dos vistas con contenido y forma distintos, y cada una tiene
 * su propio tipo:
 *
 *   LandingContent → página pública institucional (sin sesión).
 *   AppContent     → interfaz posterior al login (con usuario y su menú).
 */

/** Iconos de Material Symbols utilizados en la app. */
export type IconName =
  | 'arrow_forward'
  | 'balance'
  | 'calendar_today'
  | 'fact_check'
  | 'folder_open'
  | 'lock'
  | 'login'
  | 'logout'
  | 'menu_book'
  | 'notifications'
  | 'open_in_new'
  | 'play_arrow'
  | 'school'
  | 'verified_user';

/** Variante visual de un llamado a la acción. */
export type CtaVariant = 'primary' | 'secondary';

export interface Brand {
  readonly name: string;
  readonly tagline: string;
  readonly icon: IconName;
}

export interface NavItem {
  readonly label: string;
  readonly href: string;
  readonly current?: boolean;
}

export interface Cta {
  readonly label: string;
  readonly href: string;
  readonly icon?: IconName;
  readonly variant: CtaVariant;
}

export interface FooterContent {
  readonly left: string;
  readonly right: string;
  /** Icono opcional junto al texto de la izquierda. */
  readonly icon?: IconName;
}

/* ------------------------------------------------------------------ */
/* Landing pública institucional                                       */
/* ------------------------------------------------------------------ */

export interface LandingHero {
  readonly badge: string;
  readonly title: string;
  readonly description: string;
  readonly primaryCta: Cta;
  readonly secondaryCta: Cta;
}

export interface Principle {
  readonly icon: IconName;
  readonly text: string;
}

export interface PrincipleCard {
  readonly title: string;
  readonly items: readonly Principle[];
}

export interface SectionImage {
  readonly src: string;
  readonly alt: string;
  readonly caption: string;
  /** `true` para assets remotos que no deben pasar por el optimizador de Next. */
  readonly unoptimized?: boolean;
}

export interface AboutSection {
  readonly eyebrow: string;
  readonly title: string;
  readonly paragraphs: readonly string[];
  readonly image: SectionImage;
}

/** Cada componente del ecosistema (curso, investigación, repositorio). */
export interface Offering {
  readonly id: string;
  readonly icon: IconName;
  readonly tag: string;
  readonly title: string;
  readonly description: string;
  readonly footerNote: string;
}

export interface OfferingsSection {
  readonly eyebrow: string;
  readonly title: string;
  readonly description: string;
  readonly items: readonly Offering[];
}

export interface FinalCtaSection {
  readonly icon: IconName;
  readonly eyebrow: string;
  readonly title: string;
  readonly description: string;
  readonly cta: Cta;
  /** Ancla interna del bloque de llamada a la acción. */
  readonly anchorId: string;
}

export interface LandingContent {
  readonly brand: Brand;
  readonly nav: readonly NavItem[];
  readonly headerCta: Cta;
  readonly hero: LandingHero;
  readonly principles: PrincipleCard;
  readonly about: AboutSection;
  readonly offerings: OfferingsSection;
  readonly finalCta: FinalCtaSection;
  readonly footer: FooterContent;
  readonly updatedAt: string;
}

/* ------------------------------------------------------------------ */
/* Interfaz posterior al login                                         */
/* ------------------------------------------------------------------ */

export interface Hero {
  readonly title: string;
  readonly subtitle: string;
  readonly description: string;
}

export interface PillarImage {
  readonly src: string;
  readonly alt: string;
  readonly unoptimized?: boolean;
}

export interface Pillar {
  readonly id: string;
  readonly order: number;
  readonly icon: IconName;
  readonly title: string;
  readonly eyebrow: string;
  readonly summary: string;
  readonly image: PillarImage;
  readonly highlights: readonly string[];
  readonly cta: Cta;
  readonly status: string;
}

/** Usuario autenticado (por ahora datos de demostración). */
export interface SessionUser {
  readonly greeting: string;
  readonly affiliation: string;
  readonly initial: string;
}

export interface AppContent {
  readonly brand: Brand;
  readonly nav: readonly NavItem[];
  readonly user: SessionUser;
  readonly privacyBadge: string;
  readonly hero: Hero;
  readonly pillars: readonly Pillar[];
  readonly footer: FooterContent;
  readonly updatedAt: string;
}

/* ------------------------------------------------------------------ */
/* Respuestas de la API                                                */
/* ------------------------------------------------------------------ */

export interface ResponseMeta {
  readonly generatedAt: string;
  readonly totalItems: number;
  readonly contentVersion: string;
}

export interface LandingResponse {
  readonly data: LandingContent;
  readonly meta: ResponseMeta;
}

export interface AppContentResponse {
  readonly data: AppContent;
  readonly meta: ResponseMeta;
}

export interface HealthResponse {
  readonly status: 'ok';
  readonly service: string;
  readonly version: string;
  readonly uptimeSeconds: number;
  readonly timestamp: string;
}

export interface ApiErrorBody {
  readonly error: {
    readonly code: string;
    readonly message: string;
  };
}
