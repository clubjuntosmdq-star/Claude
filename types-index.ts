// types/index.ts

// Tenants
export interface Tenant {
  id: string;
  slug: string;
  nombre: string;
  email_contacto?: string;
  plan: 'free' | 'pro' | 'enterprise';
  activo: boolean;
  created_at: string;
  updated_at: string;
}

// Usuarios Staff
export interface UsuarioStaff {
  id: string;
  tenant_id: string;
  email: string;
  nombre_completo: string;
  rol: 'admin' | 'staff' | 'recepcion' | 'trainer';
  activo: boolean;
  created_at: string;
  updated_at: string;
}

// Socios
export interface Socio {
  id: string;
  tenant_id: string;
  nombre_completo: string;
  email?: string;
  telefono?: string;
  documento?: string;
  fecha_nacimiento?: string;
  direccion?: string;
  estado: 'activo' | 'inactivo' | 'suspendido' | 'baja_solicitada';
  salud_score: number;
  fecha_registro: string;
  created_at: string;
  updated_at: string;
}

// Planes
export interface Plan {
  id: string;
  tenant_id: string;
  nombre: string;
  precio_mensual: number;
  periodicidad: 'mensual' | 'trimestral' | 'anual';
  es_promocional: boolean;
  activo: boolean;
  created_at: string;
  updated_at: string;
}

// Membresías
export interface Membresia {
  id: string;
  tenant_id: string;
  socio_id: string;
  plan_id: string;
  fecha_inicio: string;
  fecha_fin: string;
  estado: 'activa' | 'vencida' | 'pausada' | 'cancelada';
  precio_pagado?: number;
  metodo_pago?: string;
  created_at: string;
  updated_at: string;
}

// Asistencias
export interface Asistencia {
  id: string;
  tenant_id: string;
  socio_id: string;
  timestamp: string;
  tipo: 'entrada' | 'salida';
  método?: string;
  resultado: 'exitoso' | 'denegado';
}

// Accesos Log
export interface AccesoLog {
  id: string;
  tenant_id: string;
  socio_id?: string;
  timestamp: string;
  método: 'qr' | 'dni';
  resultado: 'permitido' | 'denegado';
  motivo?: string;
  valor_escaneado?: string;
}

// Notas
export interface Nota {
  id: string;
  tenant_id: string;
  socio_id: string;
  contenido: string;
  usuario_id?: string;
  created_at: string;
  updated_at: string;
}

// Deudas
export interface Deuda {
  id: string;
  tenant_id: string;
  socio_id: string;
  monto_adeudado: number;
  fecha_vencimiento?: string;
  motivo?: string;
  estado: 'pendiente' | 'pagada' | 'condonada';
  created_at: string;
  updated_at: string;
}

// Health Score Config
export interface HealthScoreConfig {
  id: string;
  tenant_id: string;
  factor: 'asistencia' | 'pagos' | 'engagement' | 'antiguedad';
  peso_porcentaje: number;
  activo: boolean;
}

// DTOs para respuestas API
export interface DashboardStats {
  socios_activos: number;
  socios_nuevos_mes: number;
  solicitudes_baja: number;
  checkins_hoy: number;
  membresías_por_vencer: number;
  membresías_vencidas: number;
}

export interface SocioDetalle extends Socio {
  membresias?: Membresia[];
  asistencias?: Asistencia[];
  notas?: Nota[];
  deudas?: Deuda[];
}

// Tipos de respuesta API
export interface ApiResponse<T> {
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  per_page: number;
}
