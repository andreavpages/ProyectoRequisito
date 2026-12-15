/**
 * Diagrama de arquitectura del flujo: el curso enseña el proceso y la
 * extensión Send To Logseq envía el texto a Logseq vía la API HTTP local.
 * SVG inline sin dependencias, con los tokens de color de Tailwind
 * (azul marino #13273F, vino #4E0000, crema #F8F0E8) y la tipografía Lato.
 */
export function ArquitecturaSection() {
  return (
    <section
      id="arquitectura"
      aria-labelledby="arquitectura-title"
      className="flex scroll-mt-28 flex-col gap-gutter-md"
    >
      <div className="flex flex-col gap-gutter-xs">
        <h2 id="arquitectura-title" className="font-headline text-headline-lg text-accent">
          Arquitectura
        </h2>
        <span aria-hidden="true" className="h-1 w-[72px] rounded-full bg-accent" />
      </div>

      <svg
        className="mx-auto block h-auto w-full max-w-[880px] font-body"
        viewBox="0 0 1020 270"
        role="img"
        aria-labelledby="arq-next-svg-title arq-next-svg-desc"
        focusable="false"
        xmlns="http://www.w3.org/2000/svg"
      >
        <title id="arq-next-svg-title">
          Diagrama de arquitectura: IAJURISS → Send To Logseq → API local → Logseq
        </title>
        <desc id="arq-next-svg-desc">
          IAJURISS (app de terceros) envía el texto seleccionado a Send To Logseq (extensión
          del navegador; clic derecho sobre el texto). Send To Logseq envía a Logseq 0.10.15
          (grafo local en Markdown) mediante API HTTP local con token (127.0.0.1:12315), un
          bloque con texto, etiqueta y URL. El curso virtual de LegalTech (Kajabi) enseña el
          proceso.
        </desc>
        <defs>
          <marker
            id="arq-next-cabeza-flecha"
            markerWidth="10"
            markerHeight="10"
            refX="9"
            refY="5"
            orient="auto"
            markerUnits="strokeWidth"
          >
            <path d="M0,0 L10,5 L0,10 z" fill="#13273F" />
          </marker>
        </defs>

        <rect x="170" y="16" width="430" height="60" rx="12" fill="#FFEDEA" stroke="#4E0000" strokeWidth="3" />
        <text x="385" y="53" textAnchor="middle" fill="#4E0000" fontSize="23" fontWeight="700">
          <tspan x="385" dy="0">
            Curso virtual de LegalTech (Kajabi)
          </tspan>
        </text>
        <line x1="385" y1="130" x2="385" y2="76" stroke="#4E0000" strokeWidth="3" strokeDasharray="6 6" />
        <text x="397" y="110" textAnchor="start" fill="#4A4641" fontSize="18" fontStyle="italic">
          <tspan x="397" dy="0">
            enseña el proceso
          </tspan>
        </text>

        <rect x="10" y="130" width="190" height="120" rx="12" fill="#FFFFFF" stroke="#13273F" strokeWidth="3" />
        <text x="105" y="184" textAnchor="middle" fill="#13273F" fontSize="26" fontWeight="700">
          <tspan x="105" dy="0">
            IAJURISS
          </tspan>
          <tspan x="105" dy="26" fill="#4A4641" fontSize="17" fontWeight="400">
            (app de terceros)
          </tspan>
        </text>
        <line x1="200" y1="190" x2="238" y2="190" stroke="#13273F" strokeWidth="3" markerEnd="url(#arq-next-cabeza-flecha)" />

        <rect x="240" y="130" width="290" height="120" rx="12" fill="#FFFFFF" stroke="#13273F" strokeWidth="3" />
        <text x="385" y="171" textAnchor="middle" fill="#13273F" fontSize="26" fontWeight="700">
          <tspan x="385" dy="0">
            Send To Logseq
          </tspan>
          <tspan x="385" dy="26" fill="#4A4641" fontSize="17" fontWeight="400">
            (extensión; clic derecho sobre
          </tspan>
          <tspan x="385" dy="26" fill="#4A4641" fontSize="17" fontWeight="400">
            el texto seleccionado)
          </tspan>
        </text>
        <line x1="530" y1="190" x2="758" y2="190" stroke="#13273F" strokeWidth="3" markerEnd="url(#arq-next-cabeza-flecha)" />

        <text x="645" y="160" textAnchor="middle" fill="#4A4641" fontSize="18" fontStyle="italic">
          <tspan x="645" dy="0">
            API HTTP local con token
          </tspan>
          <tspan x="645" dy="20">
            (127.0.0.1:12315)
          </tspan>
        </text>
        <text x="645" y="216" textAnchor="middle" fill="#4A4641" fontSize="17" fontStyle="italic">
          <tspan x="645" dy="0">
            bloque con texto,
          </tspan>
          <tspan x="645" dy="20">
            etiqueta y URL
          </tspan>
        </text>

        <rect x="760" y="130" width="250" height="120" rx="12" fill="#FFFFFF" stroke="#13273F" strokeWidth="3" />
        <text x="885" y="184" textAnchor="middle" fill="#13273F" fontSize="26" fontWeight="700">
          <tspan x="885" dy="0">
            Logseq 0.10.15
          </tspan>
          <tspan x="885" dy="26" fill="#4A4641" fontSize="17" fontWeight="400">
            (grafo local en Markdown)
          </tspan>
        </text>
      </svg>
    </section>
  );
}
