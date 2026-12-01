import React, { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, ArrowRight } from 'lucide-react';
import { AuthUser, FormErrors } from '../types/auth';
import {
  validateConfirmPassword,
  validateEmail,
  validateFullName,
  validatePassword,
} from '../utils/validators';

/** Propiedades del formulario de registro */
interface RegisterFormProps {
  onRegisterSuccess: (user: AuthUser) => void;
}

/**
 * Formulario de creación de cuenta con estética Flosux.
 * Captura nombre, apellido, correo, contraseña, confirmación y aceptación de términos.
 */
export const RegisterForm: React.FC<RegisterFormProps> = ({
  onRegisterSuccess,
}) => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});

  /**
   * Valida todos los campos del registro antes de crear la cuenta.
   */
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const fullNameError = validateFullName(firstName);
    const emailError = validateEmail(email);
    const passwordError = validatePassword(password);
    const confirmError = validateConfirmPassword(password, confirmPassword);
    const termsError = !agreedToTerms
      ? 'Debes aceptar los términos y privacidad.'
      : undefined;

    if (fullNameError || emailError || passwordError || confirmError || termsError) {
      setErrors({
        fullName: fullNameError,
        email: emailError,
        password: passwordError,
        confirmPassword: confirmError,
        general: termsError,
      });
      return;
    }

    setErrors({});
    const fullName = `${firstName.trim()} ${lastName.trim()}`.trim();
    onRegisterSuccess({
      fullName,
      email: email.trim(),
    });
  };

  return (
    <form className="auth-form" onSubmit={handleSubmit} noValidate>
      {errors.general && (
        <div className="alert-banner alert-error" role="alert">
          <span>{errors.general}</span>
        </div>
      )}

      {/* Fila de nombre y apellido */}
      <div className="form-row-2">
        <div className="form-group">
          <input
            id="first-name"
            type="text"
            className={`form-input no-icon ${errors.fullName ? 'input-error' : ''}`}
            placeholder="Nombre"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            autoComplete="given-name"
          />
          {errors.fullName && <span className="field-error">{errors.fullName}</span>}
        </div>
        <div className="form-group">
          <input
            id="last-name"
            type="text"
            className="form-input no-icon"
            placeholder="Apellido"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            autoComplete="family-name"
          />
        </div>
      </div>

      {/* Correo electrónico */}
      <div className="form-group">
        <div className="input-wrapper">
          <Mail size={18} className="input-icon" aria-hidden="true" />
          <input
            id="register-email"
            type="email"
            className={`form-input ${errors.email ? 'input-error' : ''}`}
            placeholder="Correo electrónico"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
          />
        </div>
        {errors.email && <span className="field-error">{errors.email}</span>}
      </div>

      {/* Contraseña */}
      <div className="form-group">
        <div className="input-wrapper">
          <Lock size={18} className="input-icon" aria-hidden="true" />
          <input
            id="register-password"
            type={showPassword ? 'text' : 'password'}
            className={`form-input has-toggle ${errors.password ? 'input-error' : ''}`}
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="new-password"
          />
          <button
            type="button"
            className="toggle-password-btn"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>
        {errors.password && <span className="field-error">{errors.password}</span>}
      </div>

      {/* Confirmar contraseña */}
      <div className="form-group">
        <div className="input-wrapper">
          <Lock size={18} className="input-icon" aria-hidden="true" />
          <input
            id="register-confirm"
            type={showPassword ? 'text' : 'password'}
            className={`form-input ${errors.confirmPassword ? 'input-error' : ''}`}
            placeholder="Confirmar contraseña"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            autoComplete="new-password"
          />
        </div>
        {errors.confirmPassword && (
          <span className="field-error">{errors.confirmPassword}</span>
        )}
      </div>

      {/* Aceptación de términos */}
      <div className="terms-row">
        <input
          id="terms"
          type="checkbox"
          className="terms-checkbox"
          checked={agreedToTerms}
          onChange={(e) => setAgreedToTerms(e.target.checked)}
        />
        <label htmlFor="terms" className="terms-label">
          Acepto los Términos y la Política de Privacidad.
        </label>
      </div>

      {/* Botón principal */}
      <button type="submit" className="btn-flosux">
        <span>Crear cuenta</span>
        <ArrowRight size={17} />
      </button>
    </form>
  );
};
