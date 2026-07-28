// app/(app)/access/logs/page.tsx
'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

interface AccessLog {
  id: string;
  timestamp: string;
  método: 'qr' | 'dni';
  resultado: 'permitido' | 'denegado';
  motivo?: string;
  socio?: { nombre_completo: string };
  socios?: { nombre_completo: string };
}

export default function AccessLogsPage() {
  const [logs, setLogs] = useState<AccessLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [filtroResultado, setFiltroResultado] = useState<string | null>(null);

  useEffect(() => {
    const fetchLogs = async () => {
      try {
        const response = await fetch(`/api/access/logs${filtroResultado ? `?resultado=${filtroResultado}` : ''}`);
        if (response.ok) {
          const data = await response.json();
          setLogs(data);
        }
      } catch (error) {
        console.error('Error fetching logs:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchLogs();
  }, [filtroResultado]);

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-dark-text">Historial de Accesos</h1>
        <p className="text-dark-text opacity-70 mt-1">Log completo de intentos de acceso (QR/DNI)</p>
      </div>

      {/* Filtros */}
      <div className="card mb-6 flex gap-4">
        <button
          onClick={() => setFiltroResultado(null)}
          className={`px-4 py-2 rounded-lg transition-colors ${
            filtroResultado === null
              ? 'bg-primary text-white'
              : 'bg-dark-border text-dark-text hover:bg-opacity-80'
          }`}
        >
          Todos
        </button>
        <button
          onClick={() => setFiltroResultado('permitido')}
          className={`px-4 py-2 rounded-lg transition-colors ${
            filtroResultado === 'permitido'
              ? 'bg-success text-white'
              : 'bg-dark-border text-dark-text hover:bg-opacity-80'
          }`}
        >
          ✅ Permitidos
        </button>
        <button
          onClick={() => setFiltroResultado('denegado')}
          className={`px-4 py-2 rounded-lg transition-colors ${
            filtroResultado === 'denegado'
              ? 'bg-danger text-white'
              : 'bg-dark-border text-dark-text hover:bg-opacity-80'
          }`}
        >
          ❌ Denegados
        </button>
      </div>

      {/* Tabla */}
      <div className="card overflow-x-auto">
        {loading ? (
          <div className="text-center py-8">
            <div className="w-8 h-8 border-4 border-dark-border border-t-primary rounded-full animate-spin mx-auto" />
          </div>
        ) : logs.length === 0 ? (
          <p className="text-center text-dark-text opacity-70 py-8">No hay registros</p>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-dark-border">
                <th className="px-4 py-3 text-left text-dark-text font-semibold">Hora</th>
                <th className="px-4 py-3 text-left text-dark-text font-semibold">Socio</th>
                <th className="px-4 py-3 text-left text-dark-text font-semibold">Método</th>
                <th className="px-4 py-3 text-left text-dark-text font-semibold">Resultado</th>
                <th className="px-4 py-3 text-left text-dark-text font-semibold">Motivo</th>
              </tr>
            </thead>
            <tbody>
              {logs.map((log) => (
                <tr key={log.id} className="border-b border-dark-border hover:bg-dark-bg-secondary transition-colors">
                  <td className="px-4 py-3 text-dark-text">
                    {new Date(log.timestamp).toLocaleTimeString('es-AR')}
                  </td>
                  <td className="px-4 py-3 text-dark-text">
                    {log.socio?.nombre_completo || log.socios?.nombre_completo || '—'}
                  </td>
                  <td className="px-4 py-3">
                    <span className="px-2 py-1 bg-dark-border text-dark-text rounded text-xs font-medium">
                      {log.método.toUpperCase()}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`px-2 py-1 rounded text-xs font-medium ${
                        log.resultado === 'permitido'
                          ? 'bg-success bg-opacity-20 text-success'
                          : 'bg-danger bg-opacity-20 text-danger'
                      }`}
                    >
                      {log.resultado === 'permitido' ? '✅ Permitido' : '❌ Denegado'}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-dark-text opacity-70 text-xs">
                    {log.motivo || '—'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Botones */}
      <div className="mt-6 flex gap-2">
        <Link href="/access/scan" className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-opacity-80">
          ← Volver a escanear
        </Link>
      </div>
    </div>
  );
}
