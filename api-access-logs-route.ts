// app/(app)/api/access/logs/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { supabaseServer } from '@/lib/supabase';

export async function GET(request: NextRequest) {
  try {
    const tenantId = request.headers.get('X-Tenant-ID');
    if (!tenantId) {
      return NextResponse.json({ error: 'Tenant no identificado' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const limit = parseInt(searchParams.get('limit') || '100');
    const resultado = searchParams.get('resultado');

    const supabase = supabaseServer();
    let query = supabase
      .from('accesos_log')
      .select('*, socios(nombre_completo)')
      .eq('tenant_id', tenantId)
      .order('timestamp', { ascending: false })
      .limit(limit);

    if (resultado) {
      query = query.eq('resultado', resultado);
    }

    const { data, error } = await query;

    if (error) throw error;

    return NextResponse.json(data || []);
  } catch (error) {
    console.error('Error en GET /api/access/logs:', error);
    return NextResponse.json({ error: 'Error al obtener logs' }, { status: 500 });
  }
}
