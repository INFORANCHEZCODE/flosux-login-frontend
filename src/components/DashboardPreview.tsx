import React from 'react';
import { CheckCircle2, LogOut } from 'lucide-react';
import { AuthUser } from '../types/auth';

/** Propiedades de la vista posterior al inicio de sesión */
interface DashboardPreviewProps {
  user: AuthUser;
  onLogout: () => void;
}

/**
 * Vista de bienvenida mostrada cuando el usuario completa el inicio de sesión
 * o el registro correctamente. Permite verificar la navegación y cerrar sesión.
 */
export const DashboardPreview: React.FC<DashboardPreviewProps> = ({
  user,
  onLogout,
}) => {
  return (
    <div className="dashboard-box">
      <div className="alert-banner alert-success" role="status">
        <CheckCircle2 size={18} />
        <span>Sesión iniciada correctamente</span>
      </div>

      {/* Resumen básico de la sesión activa */}
      <div className="user-pill">
        <p>
          <strong>Usuario:</strong> {user.fullName}
        </p>
        <p>
          <strong>Correo:</strong> {user.email}
        </p>
      </div>

      <button type="button" className="btn-secondary-flosux" onClick={onLogout}>
        <LogOut size={16} />
        <span>Cerrar sesión</span>
      </button>
    </div>
  );
};
