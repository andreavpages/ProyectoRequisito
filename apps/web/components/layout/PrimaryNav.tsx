import type { NavItem } from '@smart-iuris/shared';
import { Icon } from '@/components/ui/Icon';
import { cn } from '@/lib/cn';

export interface PrimaryNavProps {
  readonly items: readonly NavItem[];
  readonly privacyBadge: string;
}

/** Menú principal. Sirve tanto para la landing como para la app. */
export function PrimaryNav({ items, privacyBadge }: PrimaryNavProps) {
  return (
    <div className="border-b border-outline-variant bg-surface-card">
      <div className="mx-auto flex max-w-7xl flex-col gap-gutter-sm px-gutter-lg lg:flex-row lg:items-center lg:justify-between lg:px-gutter-xl">
        <nav
          aria-label="Navegación principal"
          className="flex flex-wrap items-center gap-x-gutter-lg"
        >
          {items.map((item) => (
            <a
              key={item.href}
              href={item.href}
              aria-current={item.current ? 'page' : undefined}
              className={cn(
                'border-b-2 py-gutter-md transition-colors duration-state-change ease-state-change focus-visible:outline-offset-2',
                item.current
                  ? 'border-accent font-label text-label-lg text-accent'
                  : 'border-transparent font-body text-body-lg text-on-surface-variant hover:border-outline-variant hover:text-accent',
              )}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="pb-gutter-sm lg:pb-0">
          <span className="inline-flex items-center gap-gutter-xs rounded-md border border-outline-variant bg-surface px-gutter-sm py-gutter-xs font-label text-label-sm text-on-surface-variant">
            <Icon name="lock" className="text-sm text-primary" />
            <span>{privacyBadge}</span>
          </span>
        </div>
      </div>
    </div>
  );
}
