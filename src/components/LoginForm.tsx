import React, { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, ArrowRight, Chrome, Github } from 'lucide-react';
import { AuthUser, AuthView, FormErrors } from '../types/auth';
import { validateEmail, validatePassword } from '../utils/validators';

/** Propiedades del formulario de inicio de sesión */
interface LoginFormProps {
  onNavigate: (view: AuthView) => void;
  onLoginSuccess: (user: AuthUser) => void;
}

/**
 * Formulario principal de inicio de sesión con estética Flosux.
 * Incluye validación de correo y contraseña, enlace de recuperación
 * y botones de acceso rápido (simulación local).
 */
export const LoginForm: React.FC<LoginFormProps> = ({
  onNavigate,
  onLoginSuccess,
}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});

  /**
   * Valida los campos ingresados y autentica al usuario si todo es correcto.
   */
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const emailError = validateEmail(email);
    const passwordError = validatePassword(password);

    if (emailError || passwordError) {
      setErrors({
        email: emailError,
        password: passwordError,
      });
      return;
    }

    setErrors({});
    onLoginSuccess({
      fullName: email.split('@')[0],
      email: email.trim(),
    });
  };

  /**
   * Simula el inicio de sesión mediante proveedor externo (Google o GitHub).
   */
  const handleSocialDemo = (provider: 'Google' | 'GitHub') => {
    onLoginSuccess({
      fullName: `Usuario ${provider}`,
      email: `demo@${provider.toLowerCase()}.com`,
    });
  };

  return (
    <form className="auth-form" onSubmit={handleSubmit} noValidate>
      {/* Campo de correo electrónico */}
      <div className="form-group">
        <label className="sr-only" htmlFor="login-email">
          Correo electrónico
        </label>
        <div className="input-wrapper">
          <Mail size={18} className="input-icon" aria-hidden="true" />
          <input
            id="login-email"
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

      {/* Campo de contraseña con botón mostrar/ocultar */}
      <div className="form-group">
        <label className="sr-only" htmlFor="login-password">
          Contraseña
        </label>
        <div className="input-wrapper">
          <Lock size={18} className="input-icon" aria-hidden="true" />
          <input
            id="login-password"
            type={showPassword ? 'text' : 'password'}
            className={`form-input has-toggle ${errors.password ? 'input-error' : ''}`}
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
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

      {/* Enlace a recuperación de contraseña */}
      <div className="forgot-row">
        <button
          type="button"
          className="link-btn-upper"
          onClick={() => onNavigate('reset')}
        >
          ¿Olvidaste tu contraseña?
        </button>
      </div>

      {/* Botón principal de envío */}
      <button type="submit" className="btn-flosux">
        <span>Iniciar sesión</span>
        <ArrowRight size={17} />
      </button>

      {/* Separador y botones de acceso social */}
      <div className="oauth-divider">
        <span>O continúa con</span>
      </div>

      <div className="oauth-grid">
        <button
          type="button"
          className="btn-oauth-google"
          onClick={() => handleSocialDemo('Google')}
        >
          <Chrome size={18} color="#4285F4" aria-hidden="true" />
          <span>Google</span>
        </button>
        <button
          type="button"
          className="btn-oauth-github"
          onClick={() => handleSocialDemo('GitHub')}
        >
          <Github size={18} aria-hidden="true" />
          <span>GitHub</span>
        </button>
      </div>
    </form>
  );
};
