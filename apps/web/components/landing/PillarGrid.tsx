import type { Pillar } from '@smart-iuris/shared';
import { PillarCard } from './PillarCard';

export interface PillarGridProps {
  readonly pillars: readonly Pillar[];
}

/** Los dos pilares del ecosistema, ordenados por `order`. */
export function PillarGrid({ pillars }: PillarGridProps) {
  const ordered = [...pillars].sort((a, b) => a.order - b.order);

  return (
    <section
      aria-labelledby="pilares-titulo"
      className="grid grid-cols-1 items-stretch gap-gutter-xl lg:grid-cols-2"
    >
      <h2 id="pilares-titulo" className="sr-only">
        Pilares del ecosistema SmartIuris
      </h2>
      {ordered.map((pillar) => (
        <PillarCard key={pillar.id} pillar={pillar} />
      ))}
    </section>
  );
}
