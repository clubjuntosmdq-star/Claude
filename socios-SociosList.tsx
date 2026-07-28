// components/socios/SociosList.tsx
'use client';

import Link from 'next/link';
import { useSocios } from '@/lib/hooks';
import { Spinner } from '@/components/common/Spinner';
import type { Socio } from '@/types';

interface SociosListProps {
  filters?: { estado?: string; search?: string };
}

export function SociosList({ filters }: SociosListProps) {
  const { socios, loading, error } = useSocios(filters);

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <Spinner />
      </div>
    );
  }

  if (error) {
    return (
      <div className="card bg-danger bg-opacity-10 border-danger text-danger">
        <p className="font-semibold">Error al cargar socios</p>
        <p className="text-sm mt-1">{error}</p>
      </div>
    );
  }

  if (socios.length === 0) {
    return (
      <div className="card text-center py-12">
        <p className="text-dark-text opacity-70">No hay socios que mostrar</p>
        <Link
          href="/socios/nuevo"
          className="mt-4 inline-block px-4 py-2 bg-primary text-white rounded-lg hover:bg-opacity-80"
        >
          Crear primer socio
        </Link>
      </div>
    );
  }

  return (
    <div className="card overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-dark-border">
            <th className="px-4 py-3 text-left text-dark-text font-semibold">Nombre</th>
            <th className="px-4 py-3 text-left text-dark-text font-semibold">Contacto</th>
            <th className="px-4 py-3 text-left text-dark-text font-semibold">Estado</th>
            <th className="px-4 py-3 text-center text-dark-text font-semibold">Health Score</th>
            <th className="px-4 py-3 text-right text-dark-text font-semibold">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {socios.map((socio) => (
            <tr key={socio.id} className="border-b border-dark-border hover:bg-dark-bg-secondary transition-colors">
              <td className="px-4 py-3">
                <div>
                  <p className="text-dark-text font-medium">{socio.nombre_completo}</p>
                  <p className="text-xs text-dark-text opacity-60">{socio.documento}</p>
                </div>
              </td>
              <td className="px-4 py-3">
                <div className="text-xs">
                  <p className="text-dark-text">{socio.email || '-'}</p>
                  <p className="text-dark-text opacity-60">{socio.telefono || '-'}</p>
                </div>
              </td>
              <td className="px-4 py-3">
                <EstadoBadge estado={socio.estado} />
              </td>
              <td className="px-4 py-3 text-center">
                <HealthScoreBadge score={socio.salud_score} />
              </td>
              <td className="px-4 py-3 text-right">
                <div className="flex justify-end gap-2">
                  <Link
                    href={`/socios/${socio.id}`}
                    className="px-2 py-1 text-xs bg-primary text-white rounded hover:bg-opacity-80"
                  >
                    Ver
                  </Link>
                  <button className="px-2 py-1 text-xs bg-dark-border text-dark-text rounded hover:bg-opacity-80">
                    WhatsApp
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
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
    <span className={`px-2 py-1 rounded text-xs font-medium ${colorMap[estado] || 'bg-dark-border'}`}>
      {labelMap[estado] || estado}
    </span>
  );
}

function HealthScoreBadge({ score }: { score: number }) {
  let color = 'text-success';
  if (score < 50) color = 'text-danger';
  else if (score < 70) color = 'text-warning';

  return <span className={`font-bold ${color}`}>{score}</span>;
}
