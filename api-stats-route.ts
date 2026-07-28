// app/(app)/api/stats/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { supabaseServer } from '@/lib/supabase';

export async function GET(request: NextRequest) {
  try {
    // Obtener tenant_id del header (multi-tenant)
    const tenantId = request.headers.get('X-Tenant-ID');
    if (!tenantId) {
      return NextResponse.json(
        { error: 'Tenant no identificado' },
        { status: 401 },
      );
    }

    const supabase = supabaseServer();

    // 1. Socios activos
    const { count: sociosActivos } = await supabase
      .from('socios')
      .select('*', { count: 'exact', head: true })
      .eq('tenant_id', tenantId)
      .eq('estado', 'activo');

    // 2. Socios nuevos este mes
    const thisMonth = new Date();
    thisMonth.setDate(1);
    const { count: sociosNuevosMes } = await supabase
      .from('socios')
      .select('*', { count: 'exact', head: true })
      .eq('tenant_id', tenantId)
      .gte('created_at', thisMonth.toISOString());

    // 3. Solicitudes de baja
    const { count: solicitudesBaja } = await supabase
      .from('socios')
      .select('*', { count: 'exact', head: true })
      .eq('tenant_id', tenantId)
      .eq('estado', 'baja_solicitada');

    // 4. Check-ins hoy
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const { count: checkinHoy } = await supabase
      .from('asistencias')
      .select('*', { count: 'exact', head: true })
      .eq('tenant_id', tenantId)
      .gte('timestamp', today.toISOString());

    // 5. Membresías por vencer (próximos 7 días)
    const in7Days = new Date();
    in7Days.setDate(in7Days.getDate() + 7);
    const { count: membresiasVencer } = await supabase
      .from('membresias')
      .select('*', { count: 'exact', head: true })
      .eq('tenant_id', tenantId)
      .eq('estado', 'activa')
      .lte('fecha_fin', in7Days.toISOString())
      .gte('fecha_fin', today.toISOString());

    // 6. Membresías vencidas
    const { count: membresiasVencidas } = await supabase
      .from('membresias')
      .select('*', { count: 'exact', head: true })
      .eq('tenant_id', tenantId)
      .eq('estado', 'vencida');

    return NextResponse.json({
      socios_activos: sociosActivos || 0,
      socios_nuevos_mes: sociosNuevosMes || 0,
      solicitudes_baja: solicitudesBaja || 0,
      checkins_hoy: checkinHoy || 0,
      membresías_por_vencer: membresiasVencer || 0,
      membresías_vencidas: membresiasVencidas || 0,
    });
  } catch (error) {
    console.error('Error en /api/stats:', error);
    return NextResponse.json(
      { error: 'Error al obtener estadísticas' },
      { status: 500 },
    );
  }
}
