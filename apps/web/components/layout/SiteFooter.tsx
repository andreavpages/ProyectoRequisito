import type { FooterContent } from '@smart-iuris/shared';
import { Icon } from '@/components/ui/Icon';

export interface SiteFooterProps {
  readonly footer: FooterContent;
}

/** Pie común de la landing y de la app. */
export function SiteFooter({ footer }: SiteFooterProps) {
  return (
    <footer className="border-t border-outline-variant bg-surface-card px-gutter-lg py-gutter-md md:px-gutter-xl">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-gutter-sm sm:flex-row">
        <div className="flex items-center gap-gutter-xs text-on-surface-variant">
          {footer.icon ? <Icon name={footer.icon} className="shrink-0 text-base text-primary" /> : null}
          <span className="text-center font-body text-label-sm text-on-surface sm:text-left">
            {footer.left}
          </span>
        </div>
        <span className="text-center font-body text-label-sm text-on-surface-variant sm:text-right">
          {footer.right}
        </span>
      </div>
    </footer>
  );
}
