# Flosux - Módulo Front-End de Inicio de Sesión

Módulo front-end desarrollado para la evidencia **GA7-220501096-AA4-EV03** (*Componente front-end del proyecto formativo y proyectos de clase*).

**Repositorio en GitHub:** https://github.com/INFORANCHEZCODE/flosux-login-frontend

## Funcionalidades incluidas
- **Inicio de sesión:** validación de correo electrónico, validación de contraseña (mínimo 6 caracteres) y botón para mostrar/ocultar contraseña.
- **Registro de usuario:** captura de nombre completo, correo, contraseña y confirmación con validación por campo.
- **Recuperación de contraseña:** solicitud de enlace de restablecimiento con confirmación visual.
- **Navegación y sesión activa:** transición entre vistas y pantalla de bienvenida con cierre de sesión.
- **Diseño responsive:** adaptado para escritorio y dispositivos móviles.

## Estructura del proyecto
```text
src/
├── components/
│   ├── AuthLayout.tsx         # Contenedor visual común
│   ├── LoginForm.tsx          # Formulario de inicio de sesión
│   ├── RegisterForm.tsx       # Formulario de registro
│   ├── ResetPasswordForm.tsx  # Formulario de recuperación de contraseña
│   └── DashboardPreview.tsx   # Vista de bienvenida tras autenticarse
├── styles/
│   └── auth.css               # Estilos globales y responsive
├── types/
│   └── auth.ts                # Tipos e interfaces TypeScript
├── utils/
│   └── validators.ts          # Funciones puras de validación
├── App.tsx                    # Controlador de navegación entre vistas
└── main.tsx                   # Punto de entrada de React
```

## Ejecución local
```bash
npm install
npm run dev
```

## Compilación de producción
```bash
npm run build
```
