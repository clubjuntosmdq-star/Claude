// app/(app)/socios/[id]/page.tsx
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useSocio, useMembresias } from '@/lib/hooks';
import { Spinner } from '@/components/common/Spinner';

const TABS = ['Información', 'Membresías', 'Asistencias', 'Accesos', 'Notas'] as const;

export default function SocioDetallePage({ params }: { params: { id: string } }) {
  const [activeTab, setActiveTab] = useState<typeof TABS[number]>('Información');
  const { socio, loading, error } = useSocio(params.id);
  const { membresias } = useMembresias(params.id);

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <Spinner />
      </div>
    );
  }

  if (error || !socio) {
    return (
      <div className="card bg-danger bg-opacity-10 border-danger text-danger">
        <p className="font-semibold">Error al cargar socio</p>
        <Link href="/socios" className="mt-4 inline-block text-primary hover:opacity-80">
          ← Volver al listado
        </Link>
      </div>
    );
  }

  return (
    <div>
      {/* Header con acciones */}
      <div className="flex items-start justify-between mb-8">
        <div>
          <Link href="/socios" className="text-primary hover:opacity-80 mb-4 inline-block">
            ← Volver
          </Link>
          <h1 className="text-3xl font-bold text-dark-text">{socio.nombre_completo}</h1>
          <div className="flex gap-3 mt-3">
            <EstadoBadge estado={socio.estado} />
            <HealthScoreBadge score={socio.salud_score} />
          </div>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-dark-border text-dark-text rounded-lg hover:bg-opacity-80">
            📋 Registrar entrada
          </button>
          <Link
            href={`/socios/${socio.id}/editar`}
            className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-opacity-80"
          >
            ✏️ Editar
          </Link>
        </div>
      </div>

      {/* Tabs */}
      <div className="card mb-6">
        <div className="flex gap-2 border-b border-dark-border -mx-6 -mt-6 px-6 pt-6 mb-6">
          {TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-3 font-medium border-b-2 transition-colors ${
                activeTab === tab
                  ? 'border-primary text-primary'
                  : 'border-transparent text-dark-text opacity-70 hover:opacity-100'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === 'Información' && (
          <div className="grid grid-cols-2 gap-6">
            <InfoRow label="Documento" value={socio.documento} />
            <InfoRow label="Email" value={socio.email || '-'} />
            <InfoRow label="Teléfono" value={socio.telefono || '-'} />
            <InfoRow label="Fecha de Nacimiento" value={socio.fecha_nacimiento || '-'} />
            <div className="col-span-2">
              <InfoRow label="Dirección" value={socio.direccion || '-'} />
            </div>
            <InfoRow label="Registrado" value={new Date(socio.fecha_registro).toLocaleDateString('es-AR')} />
            <InfoRow label="Última actualización" value={new Date(socio.updated_at).toLocaleDateString('es-AR')} />
          </div>
        )}

        {activeTab === 'Membresías' && (
          <div className="space-y-4">
            {membresias.length === 0 ? (
              <p className="text-dark-text opacity-70">Sin membresías activas</p>
            ) : (
              membresias.map((m) => (
                <div key={m.id} className="p-4 bg-dark-bg rounded-lg border border-dark-border">
                  <div className="flex justify-between mb-2">
                    <p className="font-semibold text-dark-text">Plan</p>
                    <EstadoMembresia estado={m.estado} />
                  </div>
                  <p className="text-sm text-dark-text opacity-70">
                    {m.fecha_inicio} a {m.fecha_fin}
                  </p>
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === 'Asistencias' && (
          <div className="space-y-3">
            <p className="text-dark-text opacity-70">Últimos 10 check-ins</p>
            <div className="space-y-2">
              {['Hoy 14:32', 'Ayer 09:15', '26 julio 18:00'].map((item, i) => (
                <div key={i} className="p-3 bg-dark-bg rounded flex justify-between items-center">
                  <span className="text-dark-text">✅ Entrada</span>
                  <span className="text-xs text-dark-text opacity-60">{item}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'Accesos' && (
          <div className="text-dark-text opacity-70">
            <p>Log de intentos de acceso (QR, DNI, etc)</p>
            <p className="text-sm mt-2">Próximamente: historial completo</p>
          </div>
        )}

        {activeTab === 'Notas' && (
          <div className="space-y-4">
            <textarea
              placeholder="Agregar nota..."
              className="w-full px-4 py-2 bg-dark-bg border border-dark-border rounded-lg text-dark-text focus:outline-none focus:border-primary"
              rows={4}
            />
            <button className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-opacity-80">
              Guardar nota
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs text-dark-text opacity-70 mb-1">{label}</p>
      <p className="text-dark-text font-medium">{value}</p>
    </div>
  );
}

function EstadoBadge({ estado }: { estado: string }) {
  const colorMap: Record<string, string> = {
    activo: 'bg-success bg-opacity-10 text-success',
    inactivo: 'bg-warning bg-opacity-10 text-warning',
    suspendido: 'bg-danger bg-opacity-10 text-danger',
    baja_solicitada: 'bg-danger bg-opacity-10 text-danger',
  };

  const labelMap: Record<string, string> = {
    activo: 'Activo',
    inactivo: 'Inactivo',
    suspendido: 'Suspendido',
    baja_solicitada: 'Solicita baja',
  };

  return (
    <span className={`px-3 py-1 rounded text-sm font-medium ${colorMap[estado]}`}>
      {labelMap[estado]}
    </span>
  );
}

function HealthScoreBadge({ score }: { score: number }) {
  let color = 'bg-success';
  if (score < 50) color = 'bg-danger';
  else if (score < 70) color = 'bg-warning';

  return (
    <span className={`px-3 py-1 rounded text-sm font-bold text-white ${color}`}>
      Health Score: {score}
    </span>
  );
}

function EstadoMembresia({ estado }: { estado: string }) {
  const colorMap: Record<string, string> = {
    activa: 'text-success',
    vencida: 'text-danger',
    pausada: 'text-warning',
    cancelada: 'text-dark-text opacity-50',
  };

  return <span className={`text-sm font-medium ${colorMap[estado]}`}>{estado}</span>;
}
