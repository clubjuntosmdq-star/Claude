// components/socios/SocioFilters.tsx
'use client';

import { useState } from 'react';

interface SocioFiltersProps {
  onSearch?: (term: string) => void;
  onFilterEstado?: (estado: string | null) => void;
}

export function SocioFilters({ onSearch, onFilterEstado }: SocioFiltersProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [estado, setEstado] = useState<string | null>(null);

  const handleSearch = (value: string) => {
    setSearchTerm(value);
    onSearch?.(value);
  };

  const handleEstadoChange = (value: string) => {
    const newEstado = value === 'todos' ? null : value;
    setEstado(newEstado);
    onFilterEstado?.(newEstado);
  };

  return (
    <div className="card mb-6 space-y-4">
      {/* Búsqueda */}
      <div>
        <label className="block text-sm font-medium text-dark-text mb-2">Buscar</label>
        <input
          type="text"
          placeholder="Nombre, email, documento..."
          value={searchTerm}
          onChange={(e) => handleSearch(e.target.value)}
          className="w-full px-4 py-2 bg-dark-bg border border-dark-border rounded-lg text-dark-text placeholder-dark-text placeholder-opacity-50 focus:outline-none focus:border-primary"
        />
      </div>

      {/* Filtro por Estado */}
      <div>
        <label className="block text-sm font-medium text-dark-text mb-2">Estado</label>
        <select
          value={estado || 'todos'}
          onChange={(e) => handleEstadoChange(e.target.value)}
          className="w-full px-4 py-2 bg-dark-bg border border-dark-border rounded-lg text-dark-text focus:outline-none focus:border-primary"
        >
          <option value="todos">Todos</option>
          <option value="activo">Activos</option>
          <option value="inactivo">Inactivos</option>
          <option value="suspendido">Suspendidos</option>
          <option value="baja_solicitada">Solicitudes de Baja</option>
        </select>
      </div>

      {/* Checkboxes rápidos */}
      <div className="flex flex-wrap gap-3">
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            className="w-4 h-4 rounded border-dark-border bg-dark-bg text-primary"
          />
          <span className="text-sm text-dark-text">Con deuda</span>
        </label>
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            className="w-4 h-4 rounded border-dark-border bg-dark-bg text-primary"
          />
          <span className="text-sm text-dark-text">Membresía por vencer</span>
        </label>
      </div>

      {/* Botones de acción */}
      <div className="flex gap-2 pt-2 border-t border-dark-border">
        <button className="px-4 py-2 bg-primary text-white text-sm rounded-lg hover:bg-opacity-80 transition-colors">
          Exportar CSV
        </button>
        <button className="px-4 py-2 bg-dark-border text-dark-text text-sm rounded-lg hover:bg-opacity-80 transition-colors">
          Limpiar filtros
        </button>
      </div>
    </div>
  );
}
