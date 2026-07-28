// app/(app)/api/access/validate/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { supabaseServer } from '@/lib/supabase';

export async function POST(request: NextRequest) {
  try {
    const tenantId = request.headers.get('X-Tenant-ID');
    if (!tenantId) {
      return NextResponse.json({ error: 'Tenant no identificado' }, { status: 401 });
    }

    const { qr, dni } = await request.json();
    const supabase = supabaseServer();

    let socio = null;

    // 1. Buscar socio por QR o DNI
    if (qr) {
      const { data } = await supabase
        .from('socios')
        .select('*')
        .eq('tenant_id', tenantId)
        .eq('documento', qr) // Simplificado: QR contiene el documento
        .single();
      socio = data;
    } else if (dni) {
      const { data } = await supabase
        .from('socios')
        .select('*')
        .eq('tenant_id', tenantId)
        .eq('documento', dni)
        .single();
      socio = data;
    }

    // 2. Registrar intento de acceso
    await supabase.from('accesos_log').insert({
      tenant_id: tenantId,
      socio_id: socio?.id || null,
      timestamp: new Date().toISOString(),
      método: qr ? 'qr' : 'dni',
      resultado: socio ? 'permitido' : 'denegado',
      motivo: socio ? null : 'Socio no encontrado',
      valor_escaneado: qr || dni,
    });

    // 3. Si no existe, retornar denegado
    if (!socio) {
      return NextResponse.json({
        permitido: false,
        motivo: 'Socio no encontrado en el sistema',
      });
    }

    // 4. Validar estado del socio
    if (socio.estado === 'suspendido') {
      return NextResponse.json({
        permitido: false,
        motivo: 'Socio suspendido',
        socio: { id: socio.id, nombre: socio.nombre_completo, estado: socio.estado },
      });
    }

    if (socio.estado === 'baja_solicitada') {
      return NextResponse.json({
        permitido: false,
        motivo: 'Solicitud de baja en proceso',
        socio: { id: socio.id, nombre: socio.nombre_completo, estado: socio.estado },
      });
    }

    // 5. Validar membresía activa
    const today = new Date().toISOString().split('T')[0];
    const { data: membresia } = await supabase
      .from('membresias')
      .select('*')
      .eq('socio_id', socio.id)
      .eq('estado', 'activa')
      .gte('fecha_fin', today)
      .single();

    if (!membresia) {
      return NextResponse.json({
        permitido: false,
        motivo: 'Membresía vencida',
        socio: { id: socio.id, nombre: socio.nombre_completo, estado: socio.estado },
      });
    }

    // 6. Validar deuda bloqueante
    const { data: deudas } = await supabase
      .from('deudas')
      .select('*')
      .eq('socio_id', socio.id)
      .eq('estado', 'pendiente')
      .lte('fecha_vencimiento', today);

    if (deudas && deudas.length > 0) {
      return NextResponse.json({
        permitido: false,
        motivo: 'Deuda vencida',
        socio: { id: socio.id, nombre: socio.nombre_completo, estado: socio.estado },
      });
    }

    // 7. Registrar check-in exitoso
    await supabase.from('asistencias').insert({
      tenant_id: tenantId,
      socio_id: socio.id,
      timestamp: new Date().toISOString(),
      tipo: 'entrada',
      método: qr ? 'qr' : 'dni',
      resultado: 'exitoso',
    });

    // 8. Retornar acceso permitido
    return NextResponse.json({
      permitido: true,
      socio: {
        id: socio.id,
        nombre: socio.nombre_completo,
        estado: socio.estado,
      },
    });
  } catch (error) {
    console.error('Error en /api/access/validate:', error);
    return NextResponse.json({ error: 'Error en validación' }, { status: 500 });
  }
}
