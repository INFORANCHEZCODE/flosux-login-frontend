/**
 * Tipos e interfaces del módulo de autenticación.
 * Define las vistas disponibles y las estructuras de datos de los formularios.
 */

/** Vistas navegables dentro del módulo de autenticación */
export type AuthView = 'login' | 'register' | 'reset' | 'dashboard';

/** Datos básicos del usuario que ha iniciado sesión */
export interface AuthUser {
  fullName: string;
  email: string;
}

/** Estructura para los errores de validación por campo */
export interface FormErrors {
  fullName?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
  general?: string;
}
