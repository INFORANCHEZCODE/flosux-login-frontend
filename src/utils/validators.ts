/**
 * Funciones de validación reutilizables para los formularios de autenticación.
 * Cada función retorna un mensaje de error si el campo es inválido, o undefined si es correcto.
 */

/** Expresión regular estándar para validar formato de correo electrónico */
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Longitud mínima exigida para las contraseñas */
const MIN_PASSWORD_LENGTH = 6;

/**
 * Valida que el correo electrónico no esté vacío y tenga un formato válido.
 */
export function validateEmail(email: string): string | undefined {
  const trimmedEmail = email.trim();
  if (!trimmedEmail) {
    return 'El correo electrónico es obligatorio.';
  }
  if (!EMAIL_REGEX.test(trimmedEmail)) {
    return 'Ingresa un correo electrónico válido.';
  }
  return undefined;
}

/**
 * Valida que la contraseña cumpla con la longitud mínima requerida.
 */
export function validatePassword(password: string): string | undefined {
  if (!password) {
    return 'La contraseña es obligatoria.';
  }
  if (password.length < MIN_PASSWORD_LENGTH) {
    return `La contraseña debe tener al menos ${MIN_PASSWORD_LENGTH} caracteres.`;
  }
  return undefined;
}

/**
 * Valida que el nombre completo tenga al menos 2 caracteres visibles.
 */
export function validateFullName(fullName: string): string | undefined {
  const trimmedName = fullName.trim();
  if (!trimmedName) {
    return 'El nombre completo es obligatorio.';
  }
  if (trimmedName.length < 2) {
    return 'El nombre debe tener al menos 2 caracteres.';
  }
  return undefined;
}

/**
 * Valida que la confirmación coincida exactamente con la contraseña ingresada.
 */
export function validateConfirmPassword(
  password: string,
  confirmPassword: string
): string | undefined {
  if (!confirmPassword) {
    return 'Debes confirmar tu contraseña.';
  }
  if (password !== confirmPassword) {
    return 'Las contraseñas no coinciden.';
  }
  return undefined;
}
