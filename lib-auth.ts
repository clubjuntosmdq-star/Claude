// lib/auth.ts
import { supabase } from './supabase';

export interface AuthUser {
  id: string;
  email: string;
  tenant_id: string;
  nombre_completo: string;
  rol: 'admin' | 'staff' | 'recepcion' | 'trainer';
}

export interface Tenant {
  id: string;
  slug: string;
  nombre: string;
  plan: 'free' | 'pro' | 'enterprise';
  activo: boolean;
}

// Extraer tenant_id desde el subdominio
export function getTenantFromSubdomain(hostname: string): string | null {
  if (typeof window === 'undefined') return null; // SSR

  const parts = hostname.split('.');
  if (parts.length >= 2 && parts[0] !== 'www' && parts[0] !== 'localhost') {
    return parts[0]; // e.g., "club-ong" de "club-ong.local"
  }
  if (hostname.includes('localhost')) {
    const param = new URLSearchParams(window.location.search).get('tenant');
    return param || null;
  }
  return null;
}

// Obtener tenant_id desde localStorage (respaldo)
export function getTenantFromStorage(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('tenant_id');
}

// Obtener tenant actual (primero subdominio, luego storage)
export function getCurrentTenant(): string | null {
  const fromSubdomain = getTenantFromSubdomain(window.location.hostname);
  if (fromSubdomain) return fromSubdomain;
  return getTenantFromStorage();
}

// Obtener datos del tenant
export async function getTenantData(tenantSlug: string): Promise<Tenant | null> {
  const { data, error } = await supabase
    .from('tenants')
    .select('id, slug, nombre, plan, activo')
    .eq('slug', tenantSlug)
    .single();

  if (error) {
    console.error('Error fetching tenant:', error);
    return null;
  }

  return data;
}

// Login: email + password
export async function loginWithEmail(email: string, password: string) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    console.error('Login error:', error);
    return { error };
  }

  // Obtener usuario_staff para obtener tenant_id
  const { data: staffData, error: staffError } = await supabase
    .from('usuarios_staff')
    .select('id, tenant_id, nombre_completo, rol')
    .eq('email', email)
    .single();

  if (staffError) {
    console.error('Error fetching staff data:', staffError);
    return { error: staffError };
  }

  // Guardar tenant_id en localStorage
  localStorage.setItem('tenant_id', staffData.tenant_id);

  return {
    user: {
      id: data.user?.id || '',
      email: data.user?.email || '',
      tenant_id: staffData.tenant_id,
      nombre_completo: staffData.nombre_completo,
      rol: staffData.rol,
    },
  };
}

// Logout
export async function logout() {
  const { error } = await supabase.auth.signOut();
  localStorage.removeItem('tenant_id');
  return { error };
}

// Obtener usuario actual
export async function getCurrentUser(): Promise<AuthUser | null> {
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    return null;
  }

  const tenantId = getTenantFromStorage();
  if (!tenantId) return null;

  const { data: staffData, error: staffError } = await supabase
    .from('usuarios_staff')
    .select('id, tenant_id, nombre_completo, rol')
    .eq('email', user.email)
    .eq('tenant_id', tenantId)
    .single();

  if (staffError || !staffData) {
    return null;
  }

  return {
    id: user.id,
    email: user.email || '',
    tenant_id: staffData.tenant_id,
    nombre_completo: staffData.nombre_completo,
    rol: staffData.rol,
  };
}

// Verificar si usuario es admin del tenant
export async function isAdmin(email: string, tenantId: string): Promise<boolean> {
  const { data, error } = await supabase
    .from('usuarios_staff')
    .select('rol')
    .eq('email', email)
    .eq('tenant_id', tenantId)
    .single();

  return !error && data?.rol === 'admin';
}
