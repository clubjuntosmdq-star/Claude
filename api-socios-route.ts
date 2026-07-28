// app/(app)/api/socios/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { supabaseServer } from '@/lib/supabase';

export async function GET(request: NextRequest) {
  try {
    const tenantId = request.headers.get('X-Tenant-ID');
    if (!tenantId) {
      return NextResponse.json({ error: 'Tenant no identificado' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const estado = searchParams.get('estado');
    const search = searchParams.get('search');

    const supabase = supabaseServer();
    let query = supabase.from('socios').select('*').eq('tenant_id', tenantId);

    if (estado) query = query.eq('estado', estado);
    if (search) {
      query = query.or(
        `nombre_completo.ilike.%${search}%,email.ilike.%${search}%,documento.ilike.%${search}%`,
      );
    }

    const { data, error } = await query.order('nombre_completo', { ascending: true });

    if (error) throw error;

    return NextResponse.json(data || []);
  } catch (error) {
    console.error('Error en GET /api/socios:', error);
    return NextResponse.json({ error: 'Error al obtener socios' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const tenantId = request.headers.get('X-Tenant-ID');
    if (!tenantId) {
      return NextResponse.json({ error: 'Tenant no identificado' }, { status: 401 });
    }

    const body = await request.json();
    const supabase = supabaseServer();

    const { data, error } = await supabase
      .from('socios')
      .insert([
        {
          ...body,
          tenant_id: tenantId,
          estado: body.estado || 'activo',
          salud_score: 100,
        },
      ])
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json(data, { status: 201 });
  } catch (error) {
    console.error('Error en POST /api/socios:', error);
    return NextResponse.json({ error: 'Error al crear socio' }, { status: 500 });
  }
}
