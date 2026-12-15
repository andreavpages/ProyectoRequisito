import { Icon } from '@/components/ui/Icon';
import { cn } from '@/lib/cn';

export interface EthicsNoticeProps {
  readonly text: string;
  readonly className?: string;
}

/**
 * Aviso de uso responsable: datos simulados o anonimizados.
 * Se muestra en el portal y en la pestaña de captura.
 */
export function EthicsNotice({ text, className }: EthicsNoticeProps) {
  return (
    <aside
      role="note"
      aria-label="Aviso de uso responsable"
      className={cn(
        'flex items-start gap-gutter-sm rounded-md border-l-4 border-accent bg-accent-container px-gutter-md py-gutter-sm',
        className,
      )}
    >
      <Icon name="fact_check" className="mt-0.5 shrink-0 text-lg text-accent" />
      <p className="font-body text-body-md text-on-accent-container">{text}</p>
    </aside>
  );
}
