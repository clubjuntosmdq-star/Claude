// app/(app)/socios/page.tsx
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { SocioFilters } from '@/components/socios/SocioFilters';
import { SociosList } from '@/components/socios/SociosList';

export default function SociosPage() {
  const [filters, setFilters] = useState<{ estado?: string; search?: string }>({});

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-dark-text">Socios</h1>
          <p className="text-dark-text opacity-70 mt-1">Gestión de membros del gimnasio</p>
        </div>
        <Link
          href="/socios/nuevo"
          className="px-6 py-3 bg-primary text-white font-semibold rounded-lg hover:bg-opacity-80 transition-colors"
        >
          ➕ Nuevo Socio
        </Link>
      </div>

      {/* KPIs Quick */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="card text-center">
          <p className="text-3xl font-bold text-primary">145</p>
          <p className="text-xs text-dark-text opacity-70">Activos</p>
        </div>
        <div className="card text-center">
          <p className="text-3xl font-bold text-success">8</p>
          <p className="text-xs text-dark-text opacity-70">Nuevos mes</p>
        </div>
        <div className="card text-center">
          <p className="text-3xl font-bold text-warning">12</p>
          <p className="text-xs text-dark-text opacity-70">Por vencer</p>
        </div>
        <div className="card text-center">
          <p className="text-3xl font-bold text-danger">3</p>
          <p className="text-xs text-dark-text opacity-70">Solicitudes baja</p>
        </div>
      </div>

      {/* Filters */}
      <SocioFilters
        onSearch={(term) => setFilters((prev) => ({ ...prev, search: term }))}
        onFilterEstado={(estado) => setFilters((prev) => ({ ...prev, estado: estado || undefined }))}
      />

      {/* Listado */}
      <SociosList filters={filters} />
    </div>
  );
}
