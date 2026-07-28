// components/dashboard/StatsDashboard.tsx
'use client';

import { useDashboardStats } from '@/lib/hooks';
import { KpiCard } from './KpiCard';
import { Spinner } from '@/components/common/Spinner';

export function StatsDashboard() {
  const { stats, loading, error } = useDashboardStats();

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Spinner />
      </div>
    );
  }

  if (error) {
    return (
      <div className="card bg-danger bg-opacity-10 border-danger text-danger p-4">
        <p className="font-semibold">Error al cargar estadísticas</p>
        <p className="text-sm opacity-80 mt-1">{error}</p>
      </div>
    );
  }

  if (!stats) {
    return null;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {/* Socios Activos */}
      <KpiCard
        label="Socios Activos"
        value={stats.socios_activos}
        icon="👥"
        color="primary"
        trend={{ value: 12, direction: 'up' }}
      />

      {/* Nuevos Este Mes */}
      <KpiCard
        label="Nuevos Este Mes"
        value={stats.socios_nuevos_mes}
        icon="✨"
        color="success"
        trend={{ value: 8, direction: 'up' }}
      />

      {/* Check-ins Hoy */}
      <KpiCard
        label="Check-ins Hoy"
        value={stats.checkins_hoy}
        icon="🚪"
        color="primary"
        subtitle={`en vivo (${new Date().toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' })})`}
      />

      {/* Solicitudes de Baja */}
      <KpiCard
        label="Solicitudes de Baja"
        value={stats.solicitudes_baja}
        icon="⚠️"
        color={stats.solicitudes_baja > 0 ? 'warning' : 'success'}
      />

      {/* Membresías por Vencer */}
      <KpiCard
        label="Por Vencer (7 días)"
        value={stats.membresías_por_vencer}
        icon="📅"
        color={stats.membresías_por_vencer > 5 ? 'warning' : 'primary'}
      />

      {/* Membresías Vencidas */}
      <KpiCard
        label="Membresías Vencidas"
        value={stats.membresías_vencidas}
        icon="❌"
        color={stats.membresías_vencidas > 0 ? 'danger' : 'success'}
      />
    </div>
  );
}
