// app/(app)/membresias/planes/page.tsx
'use client';

import { useState } from 'react';

interface Plan {
  id: string;
  nombre: string;
  precio: number;
  periodicidad: string;
  membresias_activas: number;
  es_promocional: boolean;
  activo: boolean;
}

const PLANES_DEMO: Plan[] = [
  {
    id: '1',
    nombre: 'Plan Mensual',
    precio: 100,
    periodicidad: 'mensual',
    membresias_activas: 85,
    es_promocional: false,
    activo: true,
  },
  {
    id: '2',
    nombre: 'Plan Trimestral',
    precio: 270,
    periodicidad: 'trimestral',
    membresias_activas: 32,
    es_promocional: false,
    activo: true,
  },
  {
    id: '3',
    nombre: 'Plan Anual',
    precio: 900,
    periodicidad: 'anual',
    membresias_activas: 48,
    es_promocional: false,
    activo: true,
  },
  {
    id: '4',
    nombre: 'Plan Promoción 2x1',
    precio: 180,
    periodicidad: 'bimestral',
    membresias_activas: 12,
    es_promocional: true,
    activo: true,
  },
];

export default function PlanesPage() {
  const [planes, setPlanes] = useState(PLANES_DEMO);
  const [editingId, setEditingId] = useState<string | null>(null);

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-dark-text">Tipos de Planes</h1>
          <p className="text-dark-text opacity-70 mt-1">Configura los planes de membresía disponibles</p>
        </div>
        <button className="px-6 py-3 bg-primary text-white font-bold rounded-lg hover:bg-opacity-80">
          ➕ Crear Plan
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="card">
          <p className="text-3xl font-bold text-primary">{planes.length}</p>
          <p className="text-xs text-dark-text opacity-70">Planes activos</p>
        </div>
        <div className="card">
          <p className="text-3xl font-bold text-success">
            {planes.reduce((sum, p) => sum + p.membresias_activas, 0)}
          </p>
          <p className="text-xs text-dark-text opacity-70">Membresías activas</p>
        </div>
        <div className="card">
          <p className="text-3xl font-bold text-warning">
            ${(planes[0].precio * planes[0].membresias_activas).toLocaleString()}
          </p>
          <p className="text-xs text-dark-text opacity-70">Ingresos este mes</p>
        </div>
        <div className="card">
          <p className="text-3xl font-bold text-info">{planes.filter((p) => p.es_promocional).length}</p>
          <p className="text-xs text-dark-text opacity-70">Promociones activas</p>
        </div>
      </div>

      {/* Planes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {planes.map((plan) => (
          <div key={plan.id} className="card border-2 border-primary">
            {/* Encabezado */}
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="text-2xl font-bold text-dark-text">{plan.nombre}</h3>
                  {plan.es_promocional && (
                    <span className="px-2 py-1 bg-warning text-white rounded text-xs font-bold">PROMO</span>
                  )}
                </div>
                <p className="text-sm text-dark-text opacity-70">{plan.periodicidad}</p>
              </div>
              <button className="px-3 py-1 text-sm bg-dark-border text-dark-text rounded hover:bg-opacity-80">
                ⋮
              </button>
            </div>

            {/* Precio grande */}
            <div className="mb-6 pb-6 border-b border-dark-border">
              <p className="text-4xl font-bold text-primary">${plan.precio}</p>
              <p className="text-xs text-dark-text opacity-70">por {plan.periodicidad}</p>
            </div>

            {/* Stats */}
            <div className="space-y-3 mb-6">
              <div className="flex justify-between">
                <span className="text-dark-text opacity-70">Membresías activas</span>
                <span className="font-semibold text-dark-text">{plan.membresias_activas}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-dark-text opacity-70">Ingresos mensuales</span>
                <span className="font-semibold text-success">
                  ${((plan.precio / (plan.periodicidad === 'mensual' ? 1 : plan.periodicidad === 'trimestral' ? 3 : 12)) * plan.membresias_activas).toLocaleString()}
                </span>
              </div>
            </div>

            {/* Botones */}
            <div className="flex gap-2">
              <button className="flex-1 px-4 py-2 bg-primary text-white rounded-lg text-sm hover:bg-opacity-80 font-semibold">
                ✎ Editar
              </button>
              <button className="flex-1 px-4 py-2 bg-dark-border text-dark-text rounded-lg text-sm hover:bg-opacity-80 font-semibold">
                📊 Ver membresías
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Tabla de membresías por plan */}
      <div className="card">
        <h2 className="text-lg font-bold text-dark-text mb-4">Resumen de Membresías por Estado</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-dark-border">
                <th className="px-4 py-3 text-left text-dark-text font-semibold">Plan</th>
                <th className="px-4 py-3 text-center text-dark-text font-semibold">Activas</th>
                <th className="px-4 py-3 text-center text-dark-text font-semibold">Por Vencer</th>
                <th className="px-4 py-3 text-center text-dark-text font-semibold">Vencidas</th>
                <th className="px-4 py-3 text-center text-dark-text font-semibold">Pausadas</th>
              </tr>
            </thead>
            <tbody>
              {planes.map((plan) => (
                <tr key={plan.id} className="border-b border-dark-border hover:bg-dark-bg-secondary">
                  <td className="px-4 py-3 font-semibold text-dark-text">{plan.nombre}</td>
                  <td className="px-4 py-3 text-center text-success font-semibold">{plan.membresias_activas}</td>
                  <td className="px-4 py-3 text-center text-warning font-semibold">
                    {Math.floor(plan.membresias_activas * 0.15)}
                  </td>
                  <td className="px-4 py-3 text-center text-danger font-semibold">
                    {Math.floor(plan.membresias_activas * 0.05)}
                  </td>
                  <td className="px-4 py-3 text-center text-dark-text opacity-70">
                    {Math.floor(plan.membresias_activas * 0.03)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
