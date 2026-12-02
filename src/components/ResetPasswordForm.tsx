import React, { useState } from 'react';
import { Mail, ArrowLeft, Send, CheckCircle2 } from 'lucide-react';
import { AuthView } from '../types/auth';
import { validateEmail } from '../utils/validators';

/** Propiedades del formulario de recuperación de contraseña */
interface ResetPasswordFormProps {
  onNavigate: (view: AuthView) => void;
}

/**
 * Formulario de recuperación de contraseña con estética Flosux.
 * Valida el correo ingresado y muestra confirmación visual.
 */
export const ResetPasswordForm: React.FC<ResetPasswordFormProps> = ({
  onNavigate,
}) => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | undefined>(undefined);
  const [sent, setSent] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const emailError = validateEmail(email);
    if (emailError) {
      setError(emailError);
      return;
    }

    setError(undefined);
    setSent(true);
  };

  return (
    <form className="auth-form" onSubmit={handleSubmit} noValidate>
      {sent ? (
        <div className="alert-banner alert-success" role="status">
          <CheckCircle2 size={18} />
          <span>
            Instrucciones enviadas a <strong>{email.trim()}</strong>.
          </span>
        </div>
      ) : (
        <>
          <div className="form-group">
            <div className="input-wrapper">
              <Mail size={18} className="input-icon" aria-hidden="true" />
              <input
                id="reset-email"
                type="email"
                className={`form-input ${error ? 'input-error' : ''}`}
                placeholder="Correo electrónico"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
              />
            </div>
            {error && <span className="field-error">{error}</span>}
          </div>

          <button type="submit" className="btn-flosux">
            <Send size={16} />
            <span>Enviar instrucciones</span>
          </button>
        </>
      )}

      <button
        type="button"
        className="btn-secondary-flosux"
        onClick={() => onNavigate('login')}
      >
        <ArrowLeft size={16} />
        <span>Volver al inicio de sesión</span>
      </button>
    </form>
  );
};
