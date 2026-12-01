import React from 'react';
import { Boxes } from 'lucide-react';
import { AuthView } from '../types/auth';

/** Propiedades esperadas por el contenedor AuthLayout */
interface AuthLayoutProps {
  currentView: AuthView;
  heroTitle: string;
  heroTagline: string;
  onSelectView: (view: AuthView) => void;
  children: React.ReactNode;
}

/**
 * Contenedor principal con la estética de Flosux:
 * barra de marca superior, columna izquierda con mensaje de bienvenida,
 * tarjeta derecha con pestañas de navegación y pie de página persistente.
 */
export const AuthLayout: React.FC<AuthLayoutProps> = ({
  currentView,
  heroTitle,
  heroTagline,
  onSelectView,
  children,
}) => {
  const showTabs = currentView === 'login' || currentView === 'register';

  return (
    <div className="flosux-page">
      {/* Halos decorativos de fondo */}
      <div className="flosux-bg-glow" aria-hidden="true">
        <div className="glow-orb glow-orb-top" />
        <div className="glow-orb glow-orb-bottom" />
      </div>

      {/* Marca en la esquina superior izquierda */}
      <header className="flosux-brand-bar">
        <div className="flosux-logo-box" aria-hidden="true">
          <Boxes size={22} />
        </div>
        <div>
          <p className="flosux-brand-title">FLOSUX</p>
          <p className="flosux-brand-sub">Elite Efficiency</p>
        </div>
      </header>

      {/* Contenido central dividido en dos columnas */}
      <main className="flosux-main">
        <div className="flosux-container">
          {/* Columna izquierda: título principal */}
          <section className="flosux-hero" aria-label="Bienvenida">
            <h1 className="flosux-hero-title">{heroTitle}</h1>
            <p className="flosux-hero-tagline">
              {heroTagline} <span>Flosux</span>.
            </p>
          </section>

          {/* Columna derecha: tarjeta de autenticación */}
          <section className="flosux-card-wrapper" aria-label="Formulario de acceso">
            <div className="flosux-card">
              {/* Selector de pestañas entre Iniciar sesión y Crear cuenta */}
              {showTabs && (
                <div className="flosux-tabs" role="tablist">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={currentView === 'login'}
                    className={`flosux-tab-btn ${currentView === 'login' ? 'active' : ''}`}
                    onClick={() => onSelectView('login')}
                  >
                    Iniciar sesión
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={currentView === 'register'}
                    className={`flosux-tab-btn ${currentView === 'register' ? 'active' : ''}`}
                    onClick={() => onSelectView('register')}
                  >
                    Crear cuenta
                  </button>
                </div>
              )}

              <div className="flosux-card-body">{children}</div>
            </div>
          </section>
        </div>
      </main>

      {/* Pie de página persistente */}
      <footer className="flosux-footer">
        <div className="flosux-footer-inner">
          <div className="flosux-footer-links">
            <span>Términos</span>
            <span>Privacidad</span>
            <span>Documentación</span>
          </div>
          <p className="flosux-footer-copy">Flosux · Módulo Front-End</p>
        </div>
      </footer>
    </div>
  );
};
