'use strict';

/* ------------------------------------------------------------------
   Enlaces centralizados
   ------------------------------------------------------------------ */

// TODO: reemplazar por la URL real del curso en Kajabi.
const KAJABI_URL = 'https://TODO-URL-KAJABI.example';

// TODO: confirmar el nombre del grafo de Logseq y cambiar el enlace.
const LOGSEQ_GRAPH_URL = 'logseq://';

const IAJURISS_URL = 'https://iajuriss.com';
const LOGSEQ_DOWNLOAD_URL = 'https://logseq.com';

function applyExternalLinks() {
  document.querySelectorAll('[data-kajabi]').forEach((link) => {
    link.href = KAJABI_URL;
  });
  document.querySelectorAll('[data-logseq]').forEach((link) => {
    link.href = LOGSEQ_GRAPH_URL;
  });
  document.querySelectorAll('[data-iajuriss]').forEach((link) => {
    link.href = IAJURISS_URL;
  });
  document.querySelectorAll('[data-logseq-download]').forEach((link) => {
    link.href = LOGSEQ_DOWNLOAD_URL;
  });
}

/* ------------------------------------------------------------------
   Navegación por pestañas con hash (sin recargas ni 404)
   ------------------------------------------------------------------ */

const TAB_IDS = ['inicio', 'investigar', 'asi-funciona', 'formarme'];

function getTabFromHash() {
  const id = window.location.hash.replace(/^#/, '');
  return TAB_IDS.includes(id) ? id : 'inicio';
}

function showTab(id, options = {}) {
  const targetId = TAB_IDS.includes(id) ? id : 'inicio';

  TAB_IDS.forEach((tabId) => {
    const section = document.getElementById(tabId);
    if (section) section.classList.toggle('is-active', tabId === targetId);
  });

  document.querySelectorAll('[data-tab]').forEach((link) => {
    if (link.dataset.tab === targetId) {
      link.setAttribute('aria-current', 'page');
    } else {
      link.removeAttribute('aria-current');
    }
  });

  const activeSection = document.getElementById(targetId);

  if (options.focus && activeSection) {
    activeSection.focus({ preventScroll: true });
  }

  if (options.scroll) {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  }
}

function initTabs() {
  const initialTab = getTabFromHash();

  if (!window.location.hash || !TAB_IDS.includes(window.location.hash.slice(1))) {
    history.replaceState(null, '', '#' + initialTab);
  }

  showTab(initialTab);

  window.addEventListener('hashchange', () => {
    showTab(getTabFromHash(), { focus: true, scroll: true });
  });
}

/* ------------------------------------------------------------------
   Capturas de respaldo: si el archivo falta, mostrar el marcador
   ------------------------------------------------------------------ */

function markCaptureMissing(image) {
  const frame = image.closest('.capture-frame');
  const pending = frame ? frame.querySelector('.capture-pending') : null;
  const owner = image.closest('figure, .gallery-card');
  const trigger = owner
    ? owner.matches('.capture-trigger')
      ? owner
      : owner.querySelector('.capture-trigger')
    : null;

  image.hidden = true;
  if (pending) pending.hidden = false;
  if (trigger) trigger.dataset.available = 'false';
}

function initCaptureFallbacks() {
  document.querySelectorAll('img[data-capture]').forEach((image) => {
    if (image.complete && image.naturalWidth === 0) {
      markCaptureMissing(image);
      return;
    }

    image.addEventListener('error', () => markCaptureMissing(image), { once: true });
  });
}

/* ------------------------------------------------------------------
   Lightbox simple con <dialog> nativo
   ------------------------------------------------------------------ */

function initLightbox() {
  const lightbox = document.getElementById('lightbox');
  const image = document.getElementById('lightbox-image');
  const pending = document.getElementById('lightbox-pending');
  const title = document.getElementById('lightbox-title');
  const caption = document.getElementById('lightbox-caption');

  if (!lightbox || !image || !pending || !title || !caption) return;

  let lastTrigger = null;

  function open(trigger) {
    lastTrigger = trigger;
    const available = trigger.dataset.available !== 'false';
    const src = trigger.dataset.captureSrc || '';

    title.textContent = available ? 'Captura de respaldo' : 'Captura pendiente';
    caption.textContent = trigger.dataset.captureCaption || '';
    image.alt = trigger.dataset.captureAlt || '';
    image.hidden = !available;
    pending.hidden = available;

    if (available && src) {
      image.src = src;
    } else {
      image.removeAttribute('src');
    }

    if (typeof lightbox.showModal === 'function') {
      if (!lightbox.open) lightbox.showModal();
    } else {
      lightbox.setAttribute('open', '');
    }
  }

  document.querySelectorAll('[data-capture-src]').forEach((trigger) => {
    trigger.addEventListener('click', () => open(trigger));
  });

  image.addEventListener('error', () => {
    image.hidden = true;
    pending.hidden = false;
    title.textContent = 'Captura pendiente';
  });

  const closeButton = lightbox.querySelector('.lightbox__close');
  if (closeButton) {
    closeButton.addEventListener('click', () => lightbox.close());
  }

  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) lightbox.close();
  });

  lightbox.addEventListener('close', () => {
    image.removeAttribute('src');
    image.hidden = true;
    pending.hidden = true;
    if (lastTrigger) lastTrigger.focus();
  });
}

/* ------------------------------------------------------------------
   Arranque
   ------------------------------------------------------------------ */

applyExternalLinks();
initTabs();
initCaptureFallbacks();
initLightbox();
