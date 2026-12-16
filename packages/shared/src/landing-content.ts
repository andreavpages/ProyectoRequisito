import type { AppContent, LandingContent } from './types';

const BRAND_IMAGE = '/images/legaltech.svg';

const UPDATED_AT = '2026-12-14T00:00:00.000Z';

/**
 * URL del curso en Kajabi.
 * Es el único lugar donde se define; cambiar aquí actualiza el portal.
 */
const KAJABI_COURSE_URL = 'https://ponslink.mykajabi.com/offers/oxMh5LZ3/checkout';

/**
 * TODO: confirmar el enlace al grafo de Logseq (nombre del grafo incluido).
 * Por ahora abre la app sin un grafo concreto.
 */
const LOGSEQ_GRAPH_URL = 'logseq://';

const USAGE_NOTICE =
  'Usa solo casos simulados o anonimizados. No ingreses datos personales de usuarios reales de la clínica.';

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
    { label: 'Acceso', href: '#acceso' },
  ],

  headerCta: {
    label: 'Ingresar a SmartIuris',
    href: '/inicio',
    icon: 'arrow_forward',
    variant: 'primary',
  },

  hero: {
    badge: 'Ponslink Software · Portal para Derecho en Venezuela (UCV y UCAB)',
    title: 'Tecnología jurídica seria y transparente para el último año de Derecho',
    description:
      'SmartIuris es el portal de entrada a las tres herramientas que usarás en tu práctica: investigar con IAJURISS, organizar tus notas con Logseq y formarte en el Curso Virtual LegalTech.',
    primaryCta: {
      label: 'Ver las herramientas',
      href: '#que-ofrecemos',
      icon: 'arrow_forward',
      variant: 'primary',
    },
    secondaryCta: {
      label: 'Cómo funciona',
      href: '#acceso',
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
        text: 'Tus notas y expedientes se guardan en tu equipo.',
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
      'Por eso creamos SmartIuris como portal de entrada: no reemplaza a las herramientas, te lleva a ellas en el orden correcto. Investigas con IAJURISS, organizas con Logseq y te formas en el Curso Virtual LegalTech.',
    ],
    image: {
      src: BRAND_IMAGE,
      alt: 'Ilustración del portal SmartIuris para la práctica jurídica',
      caption:
        'Diseñado junto a la realidad de clínicas jurídicas, dictámenes y seminarios en UCV y UCAB.',
    },
  },

  offerings: {
    eyebrow: 'Flujo de valor',
    title: 'Qué ofrecemos',
    description:
      'Tres herramientas reales, en el orden en que las usarás: investigar, organizar y formarte.',
    items: [
      {
        id: 'iajuriss',
        icon: 'search',
        tag: 'IA jurídica · Sitio web',
        title: 'IAJURISS',
        description:
          'Búsqueda en lenguaje natural de legislación y sentencias del TSJ, con referencia y enlace al documento original.',
        footerNote: 'Investiga y contrasta antes de citar',
      },
      {
        id: 'logseq',
        icon: 'folder_open',
        tag: 'App de escritorio · Local',
        title: 'Logseq + Web Clipper',
        description:
          'Captura desde el navegador y organiza tus notas en un grafo local: plantillas de expediente, enlaces bidireccionales y tarjetas de repaso.',
        footerNote: 'Tus notas y expedientes se guardan en tu equipo',
      },
      {
        id: 'curso-legaltech',
        icon: 'school',
        tag: 'Curso en línea',
        title: 'Curso Virtual LegalTech',
        description:
          'Cinco módulos sobre uso ético de IA, prompts jurídicos, auditoría documental y verificación de fuentes, con proyecto final.',
        footerNote: 'Certificado digital de finalización',
      },
    ],
  },

  finalCta: {
    anchorId: 'acceso',
    icon: 'verified_user',
    eyebrow: 'Portal de entrada',
    title: 'Empieza por donde toca: investiga, organiza y fórmate',
    description:
      'Entra al portal y accede a las tres herramientas desde un solo lugar. Recuerda usar solo casos simulados o anonimizados.',
    cta: {
      label: 'Entrar a SmartIuris',
      href: '/inicio',
      icon: 'arrow_forward',
      variant: 'primary',
    },
  },

  footer: {
    left: 'SmartIuris · Ponslink Software — Portal para Derecho en Venezuela',
    right: 'Tres herramientas · Un flujo de trabajo',
  },

  updatedAt: UPDATED_AT,
};

/* ------------------------------------------------------------------ */
/* Portal (/inicio) y pestañas de paso                                 */
/* ------------------------------------------------------------------ */

export const appContent: AppContent = {
  brand: {
    name: 'SmartIuris',
    tagline: 'Ponslink Software — Portal LegalTech',
    icon: 'balance',
  },

  nav: [
    { label: 'Inicio', href: '/inicio' },
    { label: 'Arquitectura', href: '/inicio#arquitectura' },
    { label: '1. Investigar', href: '/investigar' },
    { label: '2. Capturar y organizar', href: '/capturar-organizar' },
    { label: '3. Formarme', href: '/formarme' },
  ],

  privacyNote: 'Tus notas y expedientes se guardan en tu equipo.',

  hub: {
    eyebrow: 'Portal SmartIuris',
    title: 'Tu flujo de trabajo jurídico en tres pasos',
    description:
      'Investiga, organiza y fórmate con las herramientas que usarás en la clínica. Cada tarjeta te lleva directo a la herramienta.',
    notice: USAGE_NOTICE,
    cards: [
      {
        id: 'investigar',
        order: 1,
        icon: 'search',
        title: 'Investigar en IAJURISS',
        description:
          'IAJURISS es un sitio web de IA jurídica venezolana: haz preguntas en lenguaje natural y obtén legislación y sentencias del TSJ con referencia y enlace al documento original.',
        highlights: [
          'Búsqueda en lenguaje natural.',
          'Referencia y enlace al documento original.',
          'Contrasta la cita antes de usarla.',
        ],
        cta: {
          label: 'Abrir IAJURISS',
          href: 'https://iajuriss.com/chat-pro',
          icon: 'open_in_new',
          external: true,
        },
      },
      {
        id: 'organizar',
        order: 2,
        icon: 'folder_open',
        title: 'Organizar en Logseq',
        description:
          'Captura y ordena tus notas en un grafo local. Usa plantillas de expediente, enlaces bidireccionales y tarjetas de repaso para no perder el hilo.',
        highlights: [
          'Plantillas de expediente: divorcio, sucesión y compraventa.',
          'Enlaces bidireccionales, grafo y tarjetas de repaso.',
          'Captura desde el navegador con Logseq Web Clipper.',
        ],
        cta: {
          label: 'Abrir mi repositorio',
          href: LOGSEQ_GRAPH_URL,
          icon: 'open_in_new',
          external: true,
        },
        links: [
          {
            label: '¿No lo tienes? Descargar Logseq',
            href: 'https://logseq.com',
            icon: 'download',
            external: true,
          },
          {
            label: 'Guía de instalación del clipper',
            href: '/capturar-organizar',
            icon: 'arrow_forward',
          },
        ],
      },
      {
        id: 'formarme',
        order: 3,
        icon: 'school',
        title: 'Formarme en LegalTech',
        description:
          'Curso de cinco módulos y un proyecto final para usar la IA con criterio jurídico y verificar fuentes.',
        highlights: [
          'Cinco módulos y proyecto final.',
          'Prompts jurídicos y uso ético de IA.',
          'Verificación de fuentes.',
        ],
        cta: {
          label: 'Acceder al Curso Virtual',
          href: KAJABI_COURSE_URL,
          icon: 'open_in_new',
          external: true,
        },
      },
    ],
  },

  investigate: {
    eyebrow: 'Paso 1',
    title: 'Investigar en IAJURISS',
    description:
      'IAJURISS es un sitio web de IA jurídica venezolana. Sirve para buscar legislación y sentencias del TSJ en lenguaje natural, con referencia y enlace al documento original.',
    points: [
      'Haz la pregunta como se la harías a un colega: «¿Qué ha dicho el TSJ sobre la pensión de alimentos en 2025?».',
      'Revisa la referencia y abre el documento original.',
      'Contrasta la cita con el texto oficial antes de incluirla en un escrito.',
    ],
    cta: {
      label: 'Abrir IAJURISS',
      href: 'https://iajuriss.com/chat-pro',
      icon: 'open_in_new',
      external: true,
    },
    note: 'IAJURISS es un sitio externo y se abre en una pestaña nueva. SmartIuris no aloja sus resultados.',
  },

  capture: {
    eyebrow: 'Paso 2',
    title: 'Capturar y organizar en Logseq',
    description:
      'Logseq es una app de escritorio local. Con el Logseq Web Clipper puedes guardar en tu grafo lo que encuentres en IAJURISS, sin copiar y pegar.',
    notice: USAGE_NOTICE,
    steps: [
      {
        order: 1,
        title: 'Instala Logseq Web Clipper',
        // TODO: enlace real a la ficha de la extensión (Chrome Web Store / Firefox Add-ons).
        description:
          'Añade la extensión del navegador. Está disponible en la tienda de tu navegador como «Logseq Web Clipper».',
        screenshotCaption: 'Extensión instalada y visible en la barra del navegador.',
      },
      {
        order: 2,
        title: 'Activa la API HTTP de Logseq',
        // TODO: confirmar la ruta exacta del ajuste según la versión de Logseq instalada.
        description:
          'Abre Logseq y entra en Ajustes → Funciones avanzadas. Activa la API HTTP y deja Logseq abierto mientras capturas.',
        screenshotCaption: 'Ajustes de Logseq con la API HTTP activada.',
      },
      {
        order: 3,
        title: 'Captura desde IAJURISS',
        // TODO: captura real del documento abierto en IAJURISS con el clipper.
        description:
          'Abre IAJURISS, busca el documento que necesitas y pulsa el icono de Logseq Web Clipper en el navegador.',
        screenshotCaption: 'Documento de IAJURISS con el icono del clipper disponible.',
      },
      {
        order: 4,
        title: 'Pulsa «Agregar a Logseq»',
        // TODO: captura real del panel del clipper con el grafo y la plantilla elegidos.
        description:
          'Elige el grafo y la plantilla de expediente. La nota queda guardada y enlazada en tu equipo.',
        screenshotCaption: 'Panel del clipper con el botón «Agregar a Logseq».',
      },
    ],
    downloadCta: {
      label: 'Descargar Logseq',
      href: 'https://logseq.com',
      icon: 'download',
      external: true,
    },
    openCta: {
      label: 'Abrir IAJURISS',
      href: 'https://iajuriss.com/chat-pro',
      icon: 'open_in_new',
      external: true,
    },
    note: 'El clipper solo funciona con Logseq abierto y la API HTTP activa.',
  },

  formation: {
    eyebrow: 'Paso 3',
    title: 'Formarme en LegalTech',
    description:
      'Curso virtual de cinco módulos y un proyecto final, alojado en Kajabi. Al terminarlo recibes un certificado digital de finalización.',
    modules: [
      {
        order: 1,
        title: 'Introducción',
        description: 'Qué es LegalTech y cómo cambia la práctica jurídica.',
      },
      {
        order: 2,
        title: 'Marco regulatorio',
        description: 'Límites y responsabilidades del uso de IA en el ejercicio del Derecho.',
      },
      {
        order: 3,
        title: 'Fundamentos técnicos',
        description: 'Cómo funcionan los modelos y qué significa una alucinación.',
      },
      {
        order: 4,
        title: 'Prompt engineering',
        description: 'Cómo formular preguntas jurídicas claras y verificables.',
      },
      {
        order: 5,
        title: 'Verificación de fuentes',
        description: 'Contrastar citas, fechas y criterios antes de usar un texto.',
      },
    ],
    projectTitle: 'Proyecto final',
    projectDescription:
      'Aplica lo aprendido a un caso simulado: investiga, organiza y redacta con fuentes verificadas.',
    cta: {
      label: 'Acceder al Curso Virtual',
      href: KAJABI_COURSE_URL,
      icon: 'open_in_new',
      external: true,
    },
    note: 'El curso se aloja en Kajabi y se abre en una pestaña nueva.',
  },

  footer: {
    left: 'Tus notas y expedientes se guardan en tu equipo.',
    right: 'SmartIuris · Ponslink Software',
    icon: 'lock',
  },

  updatedAt: UPDATED_AT,
};
