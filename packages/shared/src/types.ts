/**
 * Contrato de datos compartido entre la API (Express) y la web (Next.js).
 *
 * La web es un portal de entrada a tres herramientas externas, en este orden:
 *
 *   LandingContent → página pública institucional.
 *   AppContent     → portal (/inicio) y sus tres pestañas de paso.
 */

/** Iconos de Material Symbols utilizados en la web. */
export type IconName =
  | 'arrow_forward'
  | 'balance'
  | 'download'
  | 'extension'
  | 'fact_check'
  | 'folder_open'
  | 'lock'
  | 'menu_book'
  | 'open_in_new'
  | 'school'
  | 'search'
  | 'verified_user';

/** Variante visual de un llamado a la acción de la landing. */
export type CtaVariant = 'primary' | 'secondary';

export interface Brand {
  readonly name: string;
  readonly tagline: string;
  readonly icon: IconName;
}

export interface NavItem {
  readonly label: string;
  readonly href: string;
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

/** Cada herramienta del portal (IAJURISS, Logseq, curso). */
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
/* Portal (/inicio) y pestañas de paso                                 */
/* ------------------------------------------------------------------ */

export interface ToolLink {
  readonly label: string;
  readonly href: string;
  readonly icon?: IconName;
  /** `true` para abrir en pestaña nueva con `rel="noopener noreferrer"`. */
  readonly external?: boolean;
}

/** Tarjeta del hub: una herramienta externa y su acceso directo. */
export interface ToolCard {
  readonly id: string;
  readonly order: number;
  readonly icon: IconName;
  readonly title: string;
  readonly description: string;
  readonly highlights: readonly string[];
  readonly cta: ToolLink;
  /** Enlaces secundarios (descarga, guía de instalación). */
  readonly links?: readonly ToolLink[];
}

export interface HubSection {
  readonly eyebrow: string;
  readonly title: string;
  readonly description: string;
  /** Aviso de uso responsable visible en el portal. */
  readonly notice: string;
  readonly cards: readonly ToolCard[];
}

export interface InvestigateSection {
  readonly eyebrow: string;
  readonly title: string;
  readonly description: string;
  readonly points: readonly string[];
  readonly cta: ToolLink;
  readonly note: string;
}

export interface CaptureStep {
  readonly order: number;
  readonly title: string;
  readonly description: string;
  /** Pie de la captura que irá en el marcador de imagen. */
  readonly screenshotCaption: string;
}

export interface CaptureSection {
  readonly eyebrow: string;
  readonly title: string;
  readonly description: string;
  readonly notice: string;
  readonly steps: readonly CaptureStep[];
  readonly downloadCta: ToolLink;
  readonly openCta: ToolLink;
  readonly note: string;
}

export interface FormationModule {
  readonly order: number;
  readonly title: string;
  readonly description: string;
}

export interface FormationSection {
  readonly eyebrow: string;
  readonly title: string;
  readonly description: string;
  readonly modules: readonly FormationModule[];
  readonly projectTitle: string;
  readonly projectDescription: string;
  readonly cta: ToolLink;
  readonly note: string;
}

export interface AppContent {
  readonly brand: Brand;
  readonly nav: readonly NavItem[];
  /** Recordatorio de que el trabajo de Logseq vive en el equipo. */
  readonly privacyNote: string;
  readonly hub: HubSection;
  readonly investigate: InvestigateSection;
  readonly capture: CaptureSection;
  readonly formation: FormationSection;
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
