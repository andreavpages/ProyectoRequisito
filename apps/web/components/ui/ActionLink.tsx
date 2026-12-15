import Link from 'next/link';
import type { IconName } from '@smart-iuris/shared';
import { Icon } from '@/components/ui/Icon';
import { cn } from '@/lib/cn';

export type ActionLinkVariant = 'primary' | 'secondary' | 'link';

export interface ActionLinkProps {
  readonly label: string;
  readonly href: string;
  readonly icon?: IconName;
  /** Abre en pestaña nueva con `rel="noopener noreferrer"`. */
  readonly external?: boolean;
  readonly variant?: ActionLinkVariant;
  readonly className?: string;
}

const VARIANT_CLASSES: Record<ActionLinkVariant, string> = {
  primary:
    'inline-flex items-center justify-center gap-gutter-sm rounded-md bg-primary px-gutter-lg py-gutter-sm font-label text-label-lg text-on-primary transition-colors duration-state-change ease-state-change hover:bg-primary/90 focus-visible:outline-offset-2',
  secondary:
    'inline-flex items-center justify-center gap-gutter-sm rounded-md border border-primary px-gutter-lg py-gutter-sm font-label text-label-lg text-primary transition-colors duration-state-change ease-state-change hover:bg-primary hover:text-on-primary focus-visible:outline-offset-2',
  link:
    'inline-flex items-center gap-gutter-xs font-body text-body-md text-accent underline decoration-outline-variant underline-offset-2 transition-colors duration-state-change ease-state-change hover:text-primary hover:decoration-primary focus-visible:outline-offset-2',
};

/**
 * Enlace de acción único para toda la web.
 *
 * Centraliza el estilo de los botones y la regla de los enlaces externos:
 * siempre `target="_blank"` + `rel="noopener noreferrer"`.
 */
export function ActionLink({
  label,
  href,
  icon,
  external = false,
  variant = 'primary',
  className,
}: ActionLinkProps) {
  const classes = cn(VARIANT_CLASSES[variant], className);
  const iconClass = variant === 'link' ? 'text-base' : 'text-lg';
  const content = (
    <>
      <span>{label}</span>
      {icon ? <Icon name={icon} className={iconClass} /> : null}
    </>
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}
