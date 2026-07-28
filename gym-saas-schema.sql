-- ============================================
-- SCHEMA SUPABASE - GYM SAAS MULTI-TENANT
-- Fase 1: Socios, Membresías, Dashboard
-- ============================================

-- 1. TENANTS (Gimnasios)
CREATE TABLE tenants (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug VARCHAR(50) UNIQUE NOT NULL, -- subdominio: club-ong.localhost / club-ong.com
  nombre VARCHAR(255) NOT NULL,
  email_contacto VARCHAR(255),
  plan VARCHAR(20) DEFAULT 'free', -- 'free', 'pro', 'enterprise'
  activo BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- 2. USUARIOS STAFF (Empleados del gimnasio)
CREATE TABLE usuarios_staff (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
  email VARCHAR(255) NOT NULL,
  nombre_completo VARCHAR(255) NOT NULL,
  rol VARCHAR(50) DEFAULT 'staff', -- 'admin', 'staff', 'recepcion', 'trainer'
  activo BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(tenant_id, email)
);

-- 3. SOCIOS (Miembros del Gimnasio)
CREATE TABLE socios (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
  nombre_completo VARCHAR(255) NOT NULL,
  email VARCHAR(255),
  telefono VARCHAR(20),
  documento VARCHAR(20) UNIQUE,
  fecha_nacimiento DATE,
  direccion TEXT,
  estado VARCHAR(30) DEFAULT 'activo', -- 'activo', 'inactivo', 'suspendido', 'baja_solicitada'
  salud_score INT DEFAULT 100, -- 0-100
  fecha_registro TIMESTAMP DEFAULT NOW(),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(tenant_id, documento)
);

-- 4. PLANES (Tipos de Membresía)
CREATE TABLE planes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
  nombre VARCHAR(255) NOT NULL,
  precio_mensual DECIMAL(10, 2) NOT NULL,
  periodicidad VARCHAR(20) DEFAULT 'mensual', -- 'mensual', 'trimestral', 'anual'
  es_promocional BOOLEAN DEFAULT false,
  activo BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- 5. MEMBRESÍAS (Suscripciones del Socio)
CREATE TABLE membresias (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
  socio_id UUID NOT NULL REFERENCES socios(id) ON DELETE CASCADE,
  plan_id UUID NOT NULL REFERENCES planes(id),
  fecha_inicio DATE NOT NULL,
  fecha_fin DATE NOT NULL,
  estado VARCHAR(30) DEFAULT 'activa', -- 'activa', 'vencida', 'pausada', 'cancelada'
  precio_pagado DECIMAL(10, 2),
  metodo_pago VARCHAR(50), -- 'efectivo', 'tarjeta', 'transferencia', 'mercado_pago'
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- 6. HEALTH SCORE CONFIG (Pesos por factor)
CREATE TABLE health_score_config (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
  factor VARCHAR(50) NOT NULL, -- 'asistencia', 'pagos', 'engagement', 'antiguedad'
  peso_porcentaje INT NOT NULL, -- 0-100, debe sumar 100
  activo BOOLEAN DEFAULT true,
  UNIQUE(tenant_id, factor)
);

-- 7. ASISTENCIAS / CHECK-INS
CREATE TABLE asistencias (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
  socio_id UUID NOT NULL REFERENCES socios(id) ON DELETE CASCADE,
  timestamp TIMESTAMP DEFAULT NOW(),
  tipo VARCHAR(20) DEFAULT 'entrada', -- 'entrada', 'salida'
  método VARCHAR(50), -- 'qr', 'dni', 'manual'
  resultado VARCHAR(30) DEFAULT 'exitoso' -- 'exitoso', 'denegado'
);

-- 8. ACCESOS LOG (Historial de intentos de acceso)
CREATE TABLE accesos_log (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
  socio_id UUID REFERENCES socios(id),
  timestamp TIMESTAMP DEFAULT NOW(),
  método VARCHAR(50) NOT NULL, -- 'qr', 'dni'
  resultado VARCHAR(30) NOT NULL, -- 'permitido', 'denegado'
  motivo VARCHAR(255), -- 'membresía vencida', 'deuda', 'suspendido'
  valor_escaneado VARCHAR(255) -- el QR o DNI escaneado (sin sensibilidad)
);

-- 9. NOTAS (Anotaciones sobre socios)
CREATE TABLE notas (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
  socio_id UUID NOT NULL REFERENCES socios(id) ON DELETE CASCADE,
  contenido TEXT,
  usuario_id UUID REFERENCES usuarios_staff(id),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- 10. DEUDAS (Seguimiento de pagos pendientes)
CREATE TABLE deudas (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
  socio_id UUID NOT NULL REFERENCES socios(id) ON DELETE CASCADE,
  monto_adeudado DECIMAL(10, 2) NOT NULL,
  fecha_vencimiento DATE,
  motivo VARCHAR(255), -- 'cuota', 'matrícula'
  estado VARCHAR(30) DEFAULT 'pendiente', -- 'pendiente', 'pagada', 'condonada'
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- ============================================
-- INDEXES (Optimización)
-- ============================================
CREATE INDEX idx_socios_tenant_estado ON socios(tenant_id, estado);
CREATE INDEX idx_socios_documento ON socios(documento);
CREATE INDEX idx_membresias_tenant_socio ON membresias(tenant_id, socio_id);
CREATE INDEX idx_membresias_estado ON membresias(tenant_id, estado);
CREATE INDEX idx_asistencias_timestamp ON asistencias(tenant_id, timestamp DESC);
CREATE INDEX idx_accesos_log_timestamp ON accesos_log(tenant_id, timestamp DESC);
CREATE INDEX idx_usuarios_staff_tenant_email ON usuarios_staff(tenant_id, email);

-- ============================================
-- ROW LEVEL SECURITY (RLS) - Multi-tenant
-- ============================================

-- Enable RLS on all tables
ALTER TABLE tenants ENABLE ROW LEVEL SECURITY;
ALTER TABLE usuarios_staff ENABLE ROW LEVEL SECURITY;
ALTER TABLE socios ENABLE ROW LEVEL SECURITY;
ALTER TABLE planes ENABLE ROW LEVEL SECURITY;
ALTER TABLE membresias ENABLE ROW LEVEL SECURITY;
ALTER TABLE health_score_config ENABLE ROW LEVEL SECURITY;
ALTER TABLE asistencias ENABLE ROW LEVEL SECURITY;
ALTER TABLE accesos_log ENABLE ROW LEVEL SECURITY;
ALTER TABLE notas ENABLE ROW LEVEL SECURITY;
ALTER TABLE deudas ENABLE ROW LEVEL SECURITY;

-- RLS Policy: Usuarios de un tenant solo ven su tenant
CREATE POLICY "tenants_select_own" ON tenants
  FOR SELECT USING (id = (auth.jwt() ->> 'tenant_id')::UUID);

CREATE POLICY "usuarios_staff_select_own_tenant" ON usuarios_staff
  FOR SELECT USING (tenant_id = (auth.jwt() ->> 'tenant_id')::UUID);

CREATE POLICY "socios_select_own_tenant" ON socios
  FOR SELECT USING (tenant_id = (auth.jwt() ->> 'tenant_id')::UUID);

CREATE POLICY "membresias_select_own_tenant" ON membresias
  FOR SELECT USING (tenant_id = (auth.jwt() ->> 'tenant_id')::UUID);

-- Similar para otras tablas...
CREATE POLICY "planes_select_own_tenant" ON planes
  FOR SELECT USING (tenant_id = (auth.jwt() ->> 'tenant_id')::UUID);

CREATE POLICY "health_score_config_select_own_tenant" ON health_score_config
  FOR SELECT USING (tenant_id = (auth.jwt() ->> 'tenant_id')::UUID);

CREATE POLICY "asistencias_select_own_tenant" ON asistencias
  FOR SELECT USING (tenant_id = (auth.jwt() ->> 'tenant_id')::UUID);

CREATE POLICY "accesos_log_select_own_tenant" ON accesos_log
  FOR SELECT USING (tenant_id = (auth.jwt() ->> 'tenant_id')::UUID);

CREATE POLICY "notas_select_own_tenant" ON notas
  FOR SELECT USING (tenant_id = (auth.jwt() ->> 'tenant_id')::UUID);

CREATE POLICY "deudas_select_own_tenant" ON deudas
  FOR SELECT USING (tenant_id = (auth.jwt() ->> 'tenant_id')::UUID);

-- ============================================
-- DATOS DE EJEMPLO
-- ============================================

-- Insertar tenant de prueba (ONG Club)
INSERT INTO tenants (slug, nombre, email_contacto, plan)
VALUES ('club-ong', 'ONG Club Juntos', 'clubjuntosmdq@gmail.com', 'pro');

-- Insertar usuario staff
INSERT INTO usuarios_staff (tenant_id, email, nombre_completo, rol)
SELECT id, 'admin@club-ong.local', 'Admin Club', 'admin'
FROM tenants WHERE slug = 'club-ong';

-- Insertar planes
INSERT INTO planes (tenant_id, nombre, precio_mensual, periodicidad)
SELECT id, 'Plan Mensual', 100.00, 'mensual'
FROM tenants WHERE slug = 'club-ong';

INSERT INTO planes (tenant_id, nombre, precio_mensual, periodicidad)
SELECT id, 'Plan Anual Promoción', 900.00, 'anual'
FROM tenants WHERE slug = 'club-ong';

-- Insertar health score config (pesos: suma debe ser 100)
INSERT INTO health_score_config (tenant_id, factor, peso_porcentaje)
SELECT id, 'asistencia', 40 FROM tenants WHERE slug = 'club-ong';

INSERT INTO health_score_config (tenant_id, factor, peso_porcentaje)
SELECT id, 'pagos', 30 FROM tenants WHERE slug = 'club-ong';

INSERT INTO health_score_config (tenant_id, factor, peso_porcentaje)
SELECT id, 'engagement', 20 FROM tenants WHERE slug = 'club-ong';

INSERT INTO health_score_config (tenant_id, factor, peso_porcentaje)
SELECT id, 'antiguedad', 10 FROM tenants WHERE slug = 'club-ong';
