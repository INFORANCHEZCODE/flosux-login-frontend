import React, { useState } from 'react';
import { AuthLayout } from './components/AuthLayout';
import { LoginForm } from './components/LoginForm';
import { RegisterForm } from './components/RegisterForm';
import { ResetPasswordForm } from './components/ResetPasswordForm';
import { DashboardPreview } from './components/DashboardPreview';
import { AuthUser, AuthView } from './types/auth';

/** Textos de bienvenida de la columna izquierda según la vista activa */
const HERO_CONTENT: Record<AuthView, { title: string; tagline: string }> = {
  login: {
    title: 'Bienvenido de nuevo',
    tagline: 'Gestiona tus proyectos con',
  },
  register: {
    title: 'Crea tu cuenta',
    tagline: 'Empieza hoy en',
  },
  reset: {
    title: 'Recupera tu acceso',
    tagline: 'Seguridad simple en',
  },
  dashboard: {
    title: 'Sesión activa',
    tagline: 'Bienvenido a',
  },
};

/**
 * Componente raíz del módulo front-end de autenticación.
 * Administra la vista activa y el estado del usuario autenticado.
 */
export const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AuthView>('login');
  const [authenticatedUser, setAuthenticatedUser] = useState<AuthUser | null>(null);

  /** Maneja el acceso exitoso desde Login o Registro */
  const handleAuthSuccess = (user: AuthUser) => {
    setAuthenticatedUser(user);
    setCurrentView('dashboard');
  };

  /** Cierra la sesión actual y retorna al formulario de inicio de sesión */
  const handleLogout = () => {
    setAuthenticatedUser(null);
    setCurrentView('login');
  };

  const hero = HERO_CONTENT[currentView];

  return (
    <AuthLayout
      currentView={currentView}
      heroTitle={hero.title}
      heroTagline={hero.tagline}
      onSelectView={setCurrentView}
    >
      {currentView === 'login' && (
        <LoginForm
          onNavigate={setCurrentView}
          onLoginSuccess={handleAuthSuccess}
        />
      )}

      {currentView === 'register' && (
        <RegisterForm onRegisterSuccess={handleAuthSuccess} />
      )}

      {currentView === 'reset' && (
        <ResetPasswordForm onNavigate={setCurrentView} />
      )}

      {currentView === 'dashboard' && authenticatedUser && (
        <DashboardPreview user={authenticatedUser} onLogout={handleLogout} />
      )}
    </AuthLayout>
  );
};

export default App;
