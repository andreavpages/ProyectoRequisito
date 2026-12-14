import type { IconName } from '@smart-iuris/shared';
import { cn } from '@/lib/cn';

export interface IconProps {
  readonly name: IconName;
  readonly className?: string;
  /**
   * Solo para iconos que aportan significado por sí solos (sin texto que los
   * acompañe). Por defecto son decorativos y se ocultan a lectores de pantalla.
   */
  readonly label?: string;
}

/** Envoltorio único de los iconos: cambiar de librería se hace solo aquí. */
export function Icon({ name, className, label }: IconProps) {
  return (
    <span
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={cn('material-symbols-outlined select-none', className)}
    >
      {name}
    </span>
  );
}
