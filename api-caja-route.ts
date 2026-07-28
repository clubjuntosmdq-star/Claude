// app/(app)/api/caja/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { supabaseServer } from '@/lib/supabase';

export async function GET(request: NextRequest) {
  try {
    const tenantId = request.headers.get('X-Tenant-ID');
    if (!tenantId) {
      return NextResponse.json({ error: 'Tenant no identificado' }, { status: 401 });
    }

    const supabase = supabaseServer();
    const today = new Date().toISOString().split('T')[0];

    // Obtener movimientos del día
    const { data: movimientos } = await supabase
      .from('caja_movimientos')
      .select('*')
      .eq('tenant_id', tenantId)
      .gte('timestamp', `${today}T00:00:00`)
      .lte('timestamp', `${today}T23:59:59`)
      .order('timestamp', { ascending: false });

    // Calcular totales por método
    const totalesPorMetodo = {
      efectivo: 0,
      tarjeta_debito: 0,
      tarjeta_credito: 0,
      transferencia: 0,
      mercado_pago: 0,
    };

    let totalIngresos = 0;
    let totalEgresos = 0;

    movimientos?.forEach((mov) => {
      if (mov.tipo === 'ingreso') {
        totalIngresos += mov.monto;
        if (totalesPorMetodo[mov.metodo_pago]) {
          totalesPorMetodo[mov.metodo_pago] += mov.monto;
        }
      } else {
        totalEgresos += Math.abs(mov.monto);
      }
    });

    return NextResponse.json({
      movimientos: movimientos || [],
      totales: {
        ingresos: totalIngresos,
        egresos: totalEgresos,
        neto: totalIngresos - totalEgresos,
      },
      desglose: totalesPorMetodo,
    });
  } catch (error) {
    console.error('Error en GET /api/caja:', error);
    return NextResponse.json({ error: 'Error al obtener movimientos' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const tenantId = request.headers.get('X-Tenant-ID');
    if (!tenantId) {
      return NextResponse.json({ error: 'Tenant no identificado' }, { status: 401 });
    }

    const { tipo, monto, metodo_pago, concepto } = await request.json();
    const supabase = supabaseServer();

    const { data, error } = await supabase
      .from('caja_movimientos')
      .insert({
        tenant_id: tenantId,
        tipo,
        monto: tipo === 'egreso' ? -Math.abs(monto) : monto,
        metodo_pago,
        concepto,
        timestamp: new Date().toISOString(),
      })
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json(data, { status: 201 });
  } catch (error) {
    console.error('Error en POST /api/caja:', error);
    return NextResponse.json({ error: 'Error al registrar movimiento' }, { status: 500 });
  }
}
