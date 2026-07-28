// components/layout/Header.tsx
'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/lib/hooks';

export function Header() {
  const { user } = useAuth();
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  const [language, setLanguage] = useState<'es' | 'en'>('es');

  // Toggle tema
  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    if (typeof window !== 'undefined') {
      document.documentElement.classList.toggle('dark');
      localStorage.setItem('theme', newTheme);
    }
  };

  // Cargar tema guardado
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme') as 'light' | 'dark' | null;
      if (saved) setTheme(saved);
    }
  }, []);

  return (
    <header className="fixed top-0 right-0 left-sidebar-width bg-dark-bg-secondary border-b border-dark-border px-6 py-4 flex items-center justify-between h-16 z-40">
      {/* Left: Título/Contexto */}
      <div className="hidden md:flex items-center gap-3">
        <span className="text-sm text-dark-text opacity-70">Bienvenido,</span>
        <span className="font-semibold text-dark-text">{user?.nombre_completo || 'Usuario'}</span>
      </div>

      {/* Right: Controls */}
      <div className="flex items-center gap-4">
        {/* Selector de Idioma */}
        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value as 'es' | 'en')}
          className="text-sm bg-dark-border text-dark-text px-2 py-1 rounded border border-dark-border opacity-70 hover:opacity-100 transition-opacity"
        >
          <option value="es">🇦🇷 Español</option>
          <option value="en">🇺🇸 English</option>
        </select>

        {/* Campana de Notificaciones */}
        <button className="relative p-2 hover:bg-dark-border rounded-lg transition-colors" title="Notificaciones">
          <span className="text-lg">🔔</span>
          {/* Badge de contador */}
          <span className="absolute -top-1 -right-1 bg-danger text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
            3
          </span>
        </button>

        {/* Toggle Tema */}
        <button
          onClick={toggleTheme}
          className="p-2 hover:bg-dark-border rounded-lg transition-colors"
          title={`Cambiar a tema ${theme === 'dark' ? 'claro' : 'oscuro'}`}
        >
          {theme === 'dark' ? '☀️' : '🌙'}
        </button>

        {/* Avatar Usuario */}
        <button className="flex items-center gap-2 p-2 hover:bg-dark-border rounded-lg transition-colors">
          <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white text-sm font-bold">
            {user?.nombre_completo.charAt(0).toUpperCase() || 'U'}
          </div>
          <div className="text-xs text-right hidden sm:block">
            <p className="text-dark-text font-medium">{user?.nombre_completo?.split(' ')[0] || 'Admin'}</p>
            <p className="text-dark-text opacity-60 text-xs">{user?.rol || 'staff'}</p>
          </div>
        </button>
      </div>
    </header>
  );
}
