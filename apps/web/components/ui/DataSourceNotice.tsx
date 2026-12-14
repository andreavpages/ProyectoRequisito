import type { ContentSource } from '@/lib/api';

/**
 * Indicador de desarrollo: muestra si la página se está pintando con datos
 * de la API o con el respaldo local. Nunca se renderiza en producción.
 */
export function DataSourceNotice({ source }: { readonly source: ContentSource }) {
  if (process.env.NODE_ENV === 'production') {
    return null;
  }

  const isApi = source === 'api';

  return (
    <div
      className={`fixed bottom-4 right-4 z-50 rounded-md border px-gutter-sm py-gutter-xs font-label text-label-sm shadow-lg ${
        isApi
          ? 'border-success/40 bg-success-container text-on-success-container'
          : 'border-warning/40 bg-warning-container text-on-warning-container'
      }`}
    >
      datos: {isApi ? 'API · localhost:4000' : 'respaldo local'}
    </div>
  );
}
