import type { ToolCard as ToolCardContent } from '@smart-iuris/shared';
import { ActionLink } from '@/components/ui/ActionLink';
import { Icon } from '@/components/ui/Icon';

export interface ToolCardProps {
  readonly card: ToolCardContent;
}

/** Tarjeta del portal: una herramienta, su propósito y su acceso directo. */
export function ToolCard({ card }: ToolCardProps) {
  return (
    <article className="flex h-full flex-col justify-between gap-gutter-lg rounded-md border border-outline-variant bg-surface-card p-gutter-lg text-on-surface-card">
      <div className="flex flex-col gap-gutter-sm">
        <div className="flex items-center gap-gutter-sm">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary-container text-primary">
            <Icon name={card.icon} className="text-xl" />
          </span>
          <span className="font-label text-label-sm uppercase tracking-wide text-accent">
            Paso {card.order}
          </span>
        </div>

        <h2 className="font-headline text-headline-md text-primary">{card.title}</h2>
        <p className="text-pretty font-body text-body-md text-on-surface-variant">
          {card.description}
        </p>

        <ul className="flex flex-col gap-gutter-xs pt-gutter-xs">
          {card.highlights.map((highlight) => (
            <li
              key={highlight}
              className="flex items-start gap-gutter-sm font-body text-body-md text-on-surface"
            >
              <span
                aria-hidden="true"
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
              />
              <span>{highlight}</span>
            </li>
          ))}
        </ul>
      </div>

      <footer className="flex flex-col items-stretch gap-gutter-sm border-t border-outline-variant pt-gutter-md">
        <ActionLink
          label={card.cta.label}
          href={card.cta.href}
          icon={card.cta.icon}
          external={card.cta.external}
          variant="primary"
        />

        {card.links?.map((link) => (
          <ActionLink
            key={link.href}
            label={link.label}
            href={link.href}
            icon={link.icon}
            external={link.external}
            variant="link"
          />
        ))}
      </footer>
    </article>
  );
}
