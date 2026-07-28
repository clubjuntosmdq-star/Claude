// app/(app)/api/ventas/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { supabaseServer } from '@/lib/supabase';

export async function POST(request: NextRequest) {
  try {
    const tenantId = request.headers.get('X-Tenant-ID');
    if (!tenantId) {
      return NextResponse.json({ error: 'Tenant no identificado' }, { status: 401 });
    }

    const { items, total, metodo_pago, socio_id } = await request.json();
    const supabase = supabaseServer();

    // Registrar venta
    const { data: venta, error: ventaError } = await supabase
      .from('ventas')
      .insert({
        tenant_id: tenantId,
        socio_id: socio_id || null,
        monto_total: total,
        metodo_pago,
        items_json: items,
        timestamp: new Date().toISOString(),
      })
      .select()
      .single();

    if (ventaError) throw ventaError;

    // Registrar movimiento en caja
    await supabase.from('caja_movimientos').insert({
      tenant_id: tenantId,
      tipo: 'ingreso',
      monto: total,
      metodo_pago,
      concepto: `Venta - ${items.length} producto${items.length > 1 ? 's' : ''}`,
      venta_id: venta.id,
      timestamp: new Date().toISOString(),
    });

    return NextResponse.json(venta, { status: 201 });
  } catch (error) {
    console.error('Error en POST /api/ventas:', error);
    return NextResponse.json({ error: 'Error al registrar venta' }, { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  try {
    const tenantId = request.headers.get('X-Tenant-ID');
    if (!tenantId) {
      return NextResponse.json({ error: 'Tenant no identificado' }, { status: 401 });
    }

    const supabase = supabaseServer();
    const { data, error } = await supabase
      .from('ventas')
      .select('*, socios(nombre_completo)')
      .eq('tenant_id', tenantId)
      .order('timestamp', { ascending: false })
      .limit(50);

    if (error) throw error;

    return NextResponse.json(data || []);
  } catch (error) {
    console.error('Error en GET /api/ventas:', error);
    return NextResponse.json({ error: 'Error al obtener ventas' }, { status: 500 });
  }
}
