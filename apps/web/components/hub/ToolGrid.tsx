import type { ToolCard as ToolCardContent } from '@smart-iuris/shared';
import { ToolCard } from './ToolCard';

export interface ToolGridProps {
  readonly cards: readonly ToolCardContent[];
}

/** Las tres tarjetas del portal, ordenadas por el flujo de valor. */
export function ToolGrid({ cards }: ToolGridProps) {
  const ordered = [...cards].sort((a, b) => a.order - b.order);

  return (
    <section
      aria-labelledby="herramientas-titulo"
      className="grid grid-cols-1 items-stretch gap-gutter-lg md:grid-cols-3"
    >
      <h2 id="herramientas-titulo" className="sr-only">
        Herramientas del portal SmartIuris
      </h2>
      {ordered.map((card) => (
        <ToolCard key={card.id} card={card} />
      ))}
    </section>
  );
}
