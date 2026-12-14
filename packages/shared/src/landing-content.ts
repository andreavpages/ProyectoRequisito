import type { AppContent, LandingContent, Pillar } from './types';

const BRAND_IMAGE = '/images/legaltech.svg';

const UPDATED_AT = '2026-12-14T00:00:00.000Z';

/* ------------------------------------------------------------------ */
/* Landing pública institucional                                       */
/* ------------------------------------------------------------------ */

export const landingContent: LandingContent = {
  brand: {
    name: 'SmartIuris',
    tagline: 'Ponslink Software',
    icon: 'balance',
  },

  nav: [
    { label: 'Quiénes somos', href: '#quienes-somos' },
    { label: 'Qué ofrecemos', href: '#que-ofrecemos' },
    { label: 'Privacidad', href: '#privacidad' },
  ],

  headerCta: {
    label: 'Ingresar a SmartIuris',
    href: '/login',
    icon: 'arrow_forward',
    variant: 'primary',
  },

  hero: {
    badge: 'Ponslink Software · Solución para Derecho en Venezuela (UCV y UCAB)',
    title: 'Tecnología jurídica seria y transparente para el último año de Derecho',
    description:
      'En Ponslink Software diseñamos SmartIuris para acompañar a estudiantes de clínicas jurídicas, prácticas forenses y seminarios: unimos capacitación ética, búsqueda jurisprudencial verificable y gestión privada de expedientes en un solo ecosistema.',
    primaryCta: {
      label: 'Explorar el ecosistema',
      href: '#ingresar',
      icon: 'arrow_forward',
      variant: 'primary',
    },
    secondaryCta: {
      label: 'Conocer qué ofrecemos',
      href: '#que-ofrecemos',
      variant: 'secondary',
    },
  },

  principles: {
    title: 'Nuestros principios',
    items: [
      {
        icon: 'fact_check',
        text: 'Criterio humano primero: toda cita enlaza al texto oficial del TSJ o Gaceta.',
      },
      {
        icon: 'lock',
        text: 'Privacidad local: tus expedientes y notas viven en tu equipo, sin nube externa.',
      },
      {
        icon: 'school',
        text: 'Adaptado al pensum y a la práctica forense venezolana.',
      },
    ],
  },

  about: {
    eyebrow: 'Sobre Ponslink Software',
    title: 'Quiénes somos',
    paragraphs: [
      'Somos una consultora de software enfocada en crear herramientas sobrias y confiables para el ámbito académico y jurídico en Venezuela. Entendemos que el estudiante de último año maneja poco tiempo, alta carga documental y una legítima desconfianza hacia las herramientas de inteligencia artificial opacas.',
      'Por eso construimos SmartIuris: una arquitectura híbrida que combina lo mejor de la investigación jurídica asistida, el estudio ético y la gestión personal del conocimiento bajo control total del estudiante.',
    ],
    image: {
      src: BRAND_IMAGE,
      alt: 'Ilustración del ecosistema SmartIuris para la práctica jurídica',
      caption:
        'Diseñado junto a la realidad de clínicas jurídicas, dictámenes y seminarios en UCV y UCAB.',
    },
  },

  offerings: {
    eyebrow: 'Ecosistema integrado',
    title: 'Qué ofrecemos',
    description:
      'Tres componentes conectados que cubren desde cómo aprender a usar la tecnología con ética hasta dónde guardar cada sentencia y expediente.',
    items: [
      {
        id: 'curso-legaltech',
        icon: 'school',
        tag: 'Curso en línea',
        title: 'Curso Virtual LegalTech',
        description:
          'Programa práctico en cinco módulos sobre uso ético de IA, ingeniería de prompts jurídicos, auditoría documental y verificación obligatoria de fuentes.',
        footerNote: 'Incluye certificado digital verificable',
      },
      {
        id: 'iajuriss',
        icon: 'menu_book',
        tag: 'IA especializada',
        title: 'IAJURISS — Analítica e Investigación Jurídica',
        description:
          'La herramienta especializada del ecosistema: búsqueda semántica de legislación venezolana, doctrina y sentencias del TSJ, con enlaces directos al documento original para contrastar antes de citar.',
        footerNote: 'Citas trazables sin cajas negras',
      },
      {
        id: 'repositorio-local',
        icon: 'folder_open',
        tag: 'Logseq · IA generalista',
        title: 'Repositorio Local de Expedientes',
        description:
          'Plantillas para casos simulados de clínica jurídica, captura directa desde el navegador, grafos de notas y tarjetas de repaso en tu equipo.',
        footerNote: 'Guardado local, sin servidores externos',
      },
    ],
  },

  finalCta: {
    anchorId: 'ingresar',
    icon: 'verified_user',
    eyebrow: 'Privacidad y respaldo académico',
    title: 'Comienza a organizar tus clínicas jurídicas y materias en un solo lugar',
    description:
      'Accede al ecosistema SmartIuris para entrar a tu aula virtual, consultar jurisprudencia o abrir tu repositorio local en Logseq.',
    cta: {
      label: 'Entrar a SmartIuris',
      href: '/login',
      icon: 'arrow_forward',
      variant: 'primary',
    },
  },

  footer: {
    left: 'SmartIuris · Ponslink Software — Solución académica para Derecho en Venezuela',
    right: 'Almacenamiento local privado · Fuentes verificables',
  },

  updatedAt: UPDATED_AT,
};

/* ------------------------------------------------------------------ */
/* Interfaz posterior al login                                         */
/* ------------------------------------------------------------------ */

const pillars: readonly Pillar[] = [
  {
    id: 'curso-legaltech',
    order: 1,
    icon: 'menu_book',
    title: 'Curso Virtual de Capacitación LegalTech',
    eyebrow: 'Metodología y herramientas digitales para la práctica jurídica',
    summary: 'Formación en Prompts Jurídicos, Ética y Verificación de Fuentes',
    image: {
      src: BRAND_IMAGE,
      alt: 'Ilustración del ecosistema SmartIuris para la práctica jurídica',
    },
    highlights: [
      'Uso ético de IA, ingeniería de prompts jurídicos y técnica forense.',
      'Modelos de análisis de expedientes, gacetas y redacción de dictámenes.',
      'Certificación académica universitaria.',
    ],
    cta: {
      label: 'Acceder al Curso Virtual',
      href: '#curso-legaltech',
      icon: 'open_in_new',
      variant: 'secondary',
    },
    status: 'Estado: Activo • 5 Módulos',
  },
  {
    id: 'iajuriss',
    order: 2,
    icon: 'balance',
    title: 'Herramienta Especializada IAJURISS',
    eyebrow: 'Investigación jurídica asistida por IA y repositorio de expedientes',
    summary: 'Búsqueda semántica de jurisprudencia del TSJ y Repositorio de Expedientes.',
    image: {
      src: '/images/pilar-herramienta.png',
      alt: 'Panel de IAJURISS con búsqueda de jurisprudencia y expedientes',
    },
    highlights: [
      'Búsqueda semántica de jurisprudencia del TSJ y legislación venezolana.',
      'Plantillas de expedientes, dictámenes y notas bidireccionales locales.',
      'Captura rápida y organización privada en tu equipo.',
    ],
    cta: {
      label: 'Abrir IAJURISS',
      href: '#iajuriss',
      icon: 'play_arrow',
      variant: 'primary',
    },
    status: 'Estado: Listo • Conexión Local Segura',
  },
];

export const appContent: AppContent = {
  brand: {
    name: 'SmartIuris',
    tagline: 'Ponslink Software — Ecosistema LegalTech',
    icon: 'balance',
  },
  nav: [
    { label: 'Inicio', href: '#inicio', current: true },
    { label: 'Mi Expediente', href: '#mi-expediente' },
    { label: 'Formación LegalTech', href: '#formacion-legaltech' },
    { label: 'Consultas Jurisprudenciales', href: '#consultas-jurisprudenciales' },
  ],
  user: {
    greeting: 'Bienvenido, Estudiante de Derecho (Último Año)',
    affiliation: 'UCV / UCAB — Práctica Forense y Clínicas Jurídicas',
    initial: 'A',
  },
  privacyBadge: 'Almacenamiento Local Privado — Sin servidores externos',
  hero: {
    title: '¡Te damos la bienvenida a SmartIuris!',
    subtitle:
      'Tu ecosistema integrado de capacitación y asistencia jurídica práctica para el último año de Derecho',
    description:
      'Organiza tus casos de clínicas jurídicas, analiza jurisprudencia del TSJ de forma asistida y capacítate en el uso ético de LegalTech en un solo lugar.',
  },
  pillars,
  footer: {
    left: 'Privacidad garantizada: Tus datos y expedientes se almacenan localmente en tu equipo.',
    right: 'Consultoría por Ponslink Software — Ingeniería de Requisitos 2026',
    icon: 'verified_user',
  },
  updatedAt: UPDATED_AT,
};
