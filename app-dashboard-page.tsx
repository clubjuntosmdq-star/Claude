// app/(app)/dashboard/page.tsx
'use client';

import { DatePicker } from '@/components/dashboard/DatePicker';
import { StatsDashboard } from '@/components/dashboard/StatsDashboard';
import { useTenant } from '@/lib/hooks';

export default function DashboardPage() {
  const { tenant } = useTenant();

  return (
    <div>
      {/* Header del Dashboard */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-dark-text mb-2">
          Dashboard
          {tenant && <span className="text-primary ml-2">({tenant.nombre})</span>}
        </h1>
        <p className="text-dark-text opacity-70">Resumen de actividad y métricas clave</p>
      </div>

      {/* Date Picker */}
      <DatePicker onDateChange={(date) => console.log('Fecha seleccionada:', date)} />

      {/* Stats Grid */}
      <StatsDashboard />

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {/* Escanear QR */}
        <button className="card bg-success bg-opacity-10 border-success text-success hover:bg-opacity-20 transition-colors flex flex-col items-center justify-center py-8 font-semibold">
          <span className="text-4xl mb-2">📱</span>
          Escanear QR
        </button>

        {/* Nuevo Socio */}
        <button className="card bg-primary bg-opacity-10 border-primary text-primary hover:bg-opacity-20 transition-colors flex flex-col items-center justify-center py-8 font-semibold">
          <span className="text-4xl mb-2">➕</span>
          Nuevo Socio
        </button>

        {/* Registrar Venta */}
        <button className="card bg-info bg-opacity-10 border-info text-info hover:bg-opacity-20 transition-colors flex flex-col items-center justify-center py-8 font-semibold">
          <span className="text-4xl mb-2">💳</span>
          Registrar Venta
        </button>
      </div>

      {/* Activity Feed (Placeholder) */}
      <div className="card">
        <h2 className="text-lg font-semibold text-dark-text mb-4">Actividad Reciente</h2>
        <div className="space-y-3">
          <div className="flex items-start gap-3 pb-3 border-b border-dark-border">
            <span className="text-2xl">✅</span>
            <div className="flex-1">
              <p className="text-sm text-dark-text font-medium">Juan Pérez - Check-in</p>
              <p className="text-xs text-dark-text opacity-60">hace 5 minutos</p>
            </div>
          </div>
          <div className="flex items-start gap-3 pb-3 border-b border-dark-border">
            <span className="text-2xl">💳</span>
            <div className="flex-1">
              <p className="text-sm text-dark-text font-medium">Venta de Plan Mensual - María López</p>
              <p className="text-xs text-dark-text opacity-60">hace 15 minutos</p>
            </div>
          </div>
          <div className="flex items-start gap-3 pb-3">
            <span className="text-2xl">⚠️</span>
            <div className="flex-1">
              <p className="text-sm text-dark-text font-medium">Membresía próxima a vencer - Carlos Gómez</p>
              <p className="text-xs text-dark-text opacity-60">hace 1 hora</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
