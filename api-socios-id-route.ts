// app/(app)/api/socios/[id]/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { supabaseServer } from '@/lib/supabase';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } },
) {
  try {
    const tenantId = request.headers.get('X-Tenant-ID');
    if (!tenantId) {
      return NextResponse.json({ error: 'Tenant no identificado' }, { status: 401 });
    }

    const supabase = supabaseServer();
    const { data, error } = await supabase
      .from('socios')
      .select('*')
      .eq('id', params.id)
      .eq('tenant_id', tenantId)
      .single();

    if (error || !data) {
      return NextResponse.json({ error: 'Socio no encontrado' }, { status: 404 });
    }

    return NextResponse.json(data);
  } catch (error) {
    console.error('Error en GET /api/socios/[id]:', error);
    return NextResponse.json({ error: 'Error al obtener socio' }, { status: 500 });
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } },
) {
  try {
    const tenantId = request.headers.get('X-Tenant-ID');
    if (!tenantId) {
      return NextResponse.json({ error: 'Tenant no identificado' }, { status: 401 });
    }

    const body = await request.json();
    const supabase = supabaseServer();

    const { data, error } = await supabase
      .from('socios')
      .update(body)
      .eq('id', params.id)
      .eq('tenant_id', tenantId)
      .select()
      .single();

    if (error || !data) {
      return NextResponse.json({ error: 'Socio no encontrado' }, { status: 404 });
    }

    return NextResponse.json(data);
  } catch (error) {
    console.error('Error en PATCH /api/socios/[id]:', error);
    return NextResponse.json({ error: 'Error al actualizar socio' }, { status: 500 });
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } },
) {
  try {
    const tenantId = request.headers.get('X-Tenant-ID');
    if (!tenantId) {
      return NextResponse.json({ error: 'Tenant no identificado' }, { status: 401 });
    }

    const supabase = supabaseServer();
    const { error } = await supabase
      .from('socios')
      .delete()
      .eq('id', params.id)
      .eq('tenant_id', tenantId);

    if (error) throw error;

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error en DELETE /api/socios/[id]:', error);
    return NextResponse.json({ error: 'Error al eliminar socio' }, { status: 500 });
  }
}
