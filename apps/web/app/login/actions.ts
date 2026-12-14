'use server';

import { redirect } from 'next/navigation';

/**
 * Acceso provisional de la maqueta.
 *
 * No valida credenciales: solo continúa el flujo hacia la interfaz de la
 * aplicación. Cuando exista autenticación real, aquí se verificarán las
 * credenciales, se creará la sesión y se fijará la cookie.
 */
export async function loginAction(): Promise<void> {
  redirect('/inicio');
}
