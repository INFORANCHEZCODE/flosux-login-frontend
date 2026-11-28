import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Configuración base de Vite para el módulo front-end de autenticación
export default defineConfig({
  plugins: [react()],
});
