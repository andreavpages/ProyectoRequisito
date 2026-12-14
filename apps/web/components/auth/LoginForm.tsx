import { Icon } from '@/components/ui/Icon';

const fieldClassName =
  'w-full rounded-md border border-outline-variant bg-surface px-gutter-sm py-gutter-sm ' +
  'font-body text-body-md text-on-surface outline-none transition-colors ' +
  'focus-visible:border-primary focus-visible:outline focus-visible:outline-2 ' +
  'focus-visible:outline-offset-1 focus-visible:outline-accent';

export interface LoginFormProps {
  /** Server action que continúa el flujo (funciona incluso sin JavaScript). */
  readonly action: (formData: FormData) => void | Promise<void>;
}

/**
 * Formulario de acceso.
 *
 * Sin validaciones por ahora: solo navega a la interfaz posterior al login
 * (`/inicio`) para poder recorrer el flujo completo de las interfaces.
 */
export function LoginForm({ action }: LoginFormProps) {
  return (
    <form action={action} noValidate className="flex flex-col gap-gutter-md">
      <label className="flex flex-col gap-gutter-xs font-label text-label-sm text-on-surface">
        Correo institucional
        <input
          type="email"
          name="email"
          autoComplete="email"
          placeholder="estudiante@ucv.ve"
          className={fieldClassName}
        />
      </label>

      <label className="flex flex-col gap-gutter-xs font-label text-label-sm text-on-surface">
        Contraseña
        <input
          type="password"
          name="password"
          autoComplete="current-password"
          placeholder="••••••••"
          className={fieldClassName}
        />
      </label>

      <button
        type="submit"
        className="inline-flex items-center justify-center gap-gutter-sm rounded-md bg-primary px-gutter-lg py-gutter-sm font-label text-label-lg text-on-primary transition-colors duration-state-change ease-state-change hover:bg-primary/90 focus-visible:outline-offset-2"
      >
        Iniciar sesión
        <Icon name="login" className="text-lg" />
      </button>
    </form>
  );
}
