// app/(app)/ventas/caja/page.tsx
'use client';

import { useState } from 'react';
import Link from 'next/link';

interface MovimientoCaja {
  id: string;
  tipo: 'ingreso' | 'egreso';
  concepto: string;
  monto: number;
  metodo: string;
  timestamp: string;
  usuario: string;
}

const MOVIMIENTOS_DEMO: MovimientoCaja[] = [
  {
    id: '1',
    tipo: 'ingreso',
    concepto: 'Venta - Proteína Whey',
    monto: 2500,
    metodo: 'efectivo',
    timestamp: '2026-07-28 14:32',
    usuario: 'Juan',
  },
  {
    id: '2',
    tipo: 'ingreso',
    concepto: 'Membresía Mensual - María López',
    monto: 5000,
    metodo: 'tarjeta_credito',
    timestamp: '2026-07-28 13:15',
    usuario: 'Admin',
  },
  {
    id: '3',
    tipo: 'egreso',
    concepto: 'Reposición stock',
    monto: -1200,
    metodo: 'transferencia',
    timestamp: '2026-07-28 10:45',
    usuario: 'Admin',
  },
];

export default function CajaPage() {
  const [cajaAbierta, setCajaAbierta] = useState(true);
  const [movimientos, setMovimientos] = useState(MOVIMIENTOS_DEMO);

  const totalIngresos = movimientos
    .filter((m) => m.tipo === 'ingreso')
    .reduce((sum, m) => sum + m.monto, 0);
  const totalEgresos = Math.abs(
    movimientos.filter((m) => m.tipo === 'egreso').reduce((sum, m) => sum + m.monto, 0),
  );
  const neto = totalIngresos - totalEgresos;

  const desglosePago = {
    efectivo: movimientos
      .filter((m) => m.metodo === 'efectivo' && m.tipo === 'ingreso')
      .reduce((sum, m) => sum + m.monto, 0),
    tarjeta_debito: movimientos
      .filter((m) => m.metodo === 'tarjeta_debito' && m.tipo === 'ingreso')
      .reduce((sum, m) => sum + m.monto, 0),
    tarjeta_credito: movimientos
      .filter((m) => m.metodo === 'tarjeta_credito' && m.tipo === 'ingreso')
      .reduce((sum, m) => sum + m.monto, 0),
    transferencia: movimientos
      .filter((m) => m.metodo === 'transferencia' && m.tipo === 'ingreso')
      .reduce((sum, m) => sum + m.monto, 0),
    mercado_pago: movimientos
      .filter((m) => m.metodo === 'mercado_pago' && m.tipo === 'ingreso')
      .reduce((sum, m) => sum + m.monto, 0),
  };

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-dark-text">Caja</h1>
          <p className="text-dark-text opacity-70 mt-1">Movimientos de hoy (28 julio 2026)</p>
        </div>
        <div>
          {cajaAbierta ? (
            <button
              onClick={() => setCajaAbierta(false)}
              className="px-6 py-3 bg-danger text-white font-bold rounded-lg hover:bg-opacity-80"
            >
              ⊘ Cerrar Caja
            </button>
          ) : (
            <button onClick={() => setCajaAbierta(true)} className="px-6 py-3 bg-success text-white font-bold rounded-lg hover:bg-opacity-80">
              ✓ Abrir Caja
            </button>
          )}
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="card">
          <p className="text-3xl font-bold text-success">${totalIngresos.toLocaleString()}</p>
          <p className="text-xs text-dark-text opacity-70">Ingresos</p>
        </div>
        <div className="card">
          <p className="text-3xl font-bold text-danger">${totalEgresos.toLocaleString()}</p>
          <p className="text-xs text-dark-text opacity-70">Egresos</p>
        </div>
        <div className="card">
          <p className="text-3xl font-bold text-primary">${neto.toLocaleString()}</p>
          <p className="text-xs text-dark-text opacity-70">Neto</p>
        </div>
        <div className={`card ${cajaAbierta ? 'bg-success bg-opacity-10' : 'bg-danger bg-opacity-10'}`}>
          <p className={`text-2xl font-bold ${cajaAbierta ? 'text-success' : 'text-danger'}`}>
            {cajaAbierta ? 'ABIERTA' : 'CERRADA'}
          </p>
          <p className="text-xs text-dark-text opacity-70">Estado</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Desglose por método */}
        <div className="card">
          <h2 className="text-lg font-bold text-dark-text mb-4">Ingresos por Método</h2>
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-dark-text opacity-70">💵 Efectivo</span>
              <span className="font-semibold text-dark-text">${desglosePago.efectivo}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-dark-text opacity-70">💳 Débito</span>
              <span className="font-semibold text-dark-text">${desglosePago.tarjeta_debito}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-dark-text opacity-70">💳 Crédito</span>
              <span className="font-semibold text-dark-text">${desglosePago.tarjeta_credito}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-dark-text opacity-70">🏦 Transferencia</span>
              <span className="font-semibold text-dark-text">${desglosePago.transferencia}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-dark-text opacity-70">🔵 Mercado Pago</span>
              <span className="font-semibold text-dark-text">${desglosePago.mercado_pago}</span>
            </div>
          </div>
        </div>

        {/* Resumen */}
        <div className="card">
          <h2 className="text-lg font-bold text-dark-text mb-4">Resumen Diario</h2>
          <div className="space-y-3 text-sm">
            <div>
              <p className="text-dark-text opacity-70">Monto Inicial</p>
              <p className="text-lg font-bold text-dark-text">$500</p>
            </div>
            <div className="border-t border-dark-border pt-3">
              <p className="text-dark-text opacity-70">Efectivo Esperado</p>
              <p className="text-lg font-bold text-primary">$500 + ${desglosePago.efectivo}</p>
            </div>
            <div>
              <p className="text-dark-text opacity-70">Efectivo Real</p>
              <input
                type="number"
                placeholder="Ingresa monto"
                className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded text-dark-text text-sm focus:outline-none focus:border-primary"
              />
            </div>
          </div>
        </div>

        {/* Botones */}
        <div className="space-y-3">
          <button className="w-full px-4 py-3 bg-primary text-white rounded-lg hover:bg-opacity-80 font-semibold">
            ➕ Ingreso Manual
          </button>
          <button className="w-full px-4 py-3 bg-danger text-white rounded-lg hover:bg-opacity-80 font-semibold">
            ➖ Egreso / Retiro
          </button>
          <Link
            href="/ventas/pos"
            className="block w-full px-4 py-3 bg-success text-white rounded-lg hover:bg-opacity-80 font-semibold text-center"
          >
            💳 Ir a POS
          </Link>
          <button className="w-full px-4 py-3 bg-dark-border text-dark-text rounded-lg hover:bg-opacity-80 font-semibold">
            📄 Exportar Reporte
          </button>
        </div>
      </div>

      {/* Tabla de movimientos */}
      <div className="card mt-6">
        <h2 className="text-lg font-bold text-dark-text mb-4">Movimientos del Día</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-dark-border">
                <th className="px-4 py-3 text-left text-dark-text font-semibold">Hora</th>
                <th className="px-4 py-3 text-left text-dark-text font-semibold">Concepto</th>
                <th className="px-4 py-3 text-left text-dark-text font-semibold">Método</th>
                <th className="px-4 py-3 text-right text-dark-text font-semibold">Monto</th>
                <th className="px-4 py-3 text-left text-dark-text font-semibold">Usuario</th>
              </tr>
            </thead>
            <tbody>
              {movimientos.map((mov) => (
                <tr key={mov.id} className="border-b border-dark-border hover:bg-dark-bg-secondary">
                  <td className="px-4 py-3 text-dark-text text-sm">{mov.timestamp.split(' ')[1]}</td>
                  <td className="px-4 py-3 text-dark-text text-sm">{mov.concepto}</td>
                  <td className="px-4 py-3 text-dark-text text-sm">{mov.metodo}</td>
                  <td className={`px-4 py-3 text-right font-semibold text-sm ${mov.tipo === 'ingreso' ? 'text-success' : 'text-danger'}`}>
                    {mov.tipo === 'ingreso' ? '+' : ''}${Math.abs(mov.monto)}
                  </td>
                  <td className="px-4 py-3 text-dark-text text-sm">{mov.usuario}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
