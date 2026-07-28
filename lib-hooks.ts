// lib/hooks.ts
'use client';

import { useEffect, useState, useCallback } from 'react';
import { supabase } from './supabase';
import { getCurrentUser, getTenantFromStorage, getTenantData } from './auth';
import type { AuthUser, Tenant } from './auth';
import type { Socio, DashboardStats, Membresia } from '@/types';

// Hook: Obtener usuario autenticado
export function useAuth() {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadUser = async () => {
      try {
        const currentUser = await getCurrentUser();
        setUser(currentUser);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Auth error');
      } finally {
        setLoading(false);
      }
    };

    loadUser();
  }, []);

  return { user, loading, error };
}

// Hook: Obtener tenant actual
export function useTenant() {
  const [tenant, setTenant] = useState<Tenant | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadTenant = async () => {
      try {
        const tenantId = getTenantFromStorage();
        if (!tenantId) throw new Error('No tenant found');

        const { data } = await supabase
          .from('tenants')
          .select('*')
          .eq('id', tenantId)
          .single();

        setTenant(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Tenant error');
      } finally {
        setLoading(false);
      }
    };

    loadTenant();
  }, []);

  return { tenant, loading, error };
}

// Hook: Listar socios
export function useSocios(filters?: { estado?: string; search?: string }) {
  const [socios, setSocios] = useState<Socio[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const tenantId = getTenantFromStorage();

  useEffect(() => {
    const fetchSocios = async () => {
      try {
        if (!tenantId) throw new Error('No tenant');

        let query = supabase.from('socios').select('*').eq('tenant_id', tenantId);

        if (filters?.estado) {
          query = query.eq('estado', filters.estado);
        }

        if (filters?.search) {
          query = query.or(
            `nombre_completo.ilike.%${filters.search}%,email.ilike.%${filters.search}%,documento.ilike.%${filters.search}%`,
          );
        }

        const { data, error: err } = await query;

        if (err) throw err;
        setSocios(data || []);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Fetch error');
      } finally {
        setLoading(false);
      }
    };

    fetchSocios();
  }, [tenantId, filters?.estado, filters?.search]);

  return { socios, loading, error };
}

// Hook: Obtener socio individual
export function useSocio(socioId: string) {
  const [socio, setSocio] = useState<Socio | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchSocio = async () => {
      try {
        const { data, error: err } = await supabase
          .from('socios')
          .select('*')
          .eq('id', socioId)
          .single();

        if (err) throw err;
        setSocio(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Fetch error');
      } finally {
        setLoading(false);
      }
    };

    if (socioId) fetchSocio();
  }, [socioId]);

  return { socio, loading, error };
}

// Hook: Dashboard stats
export function useDashboardStats() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const tenantId = getTenantFromStorage();

  useEffect(() => {
    const fetchStats = async () => {
      try {
        if (!tenantId) throw new Error('No tenant');

        // Llamar a API interna
        const response = await fetch('/api/stats', {
          headers: { 'X-Tenant-ID': tenantId },
        });

        if (!response.ok) throw new Error('Failed to fetch stats');
        const data = await response.json();
        setStats(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Stats error');
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, [tenantId]);

  return { stats, loading, error };
}

// Hook: Crear socio
export function useCreateSocio() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const create = useCallback(
    async (socio: Omit<Socio, 'id' | 'created_at' | 'updated_at'>) => {
      setLoading(true);
      try {
        const tenantId = getTenantFromStorage();
        if (!tenantId) throw new Error('No tenant');

        const { data, error: err } = await supabase
          .from('socios')
          .insert([{ ...socio, tenant_id: tenantId }])
          .select()
          .single();

        if (err) throw err;
        return data;
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Create error';
        setError(message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  return { create, loading, error };
}

// Hook: Actualizar socio
export function useUpdateSocio() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const update = useCallback(
    async (socioId: string, changes: Partial<Socio>) => {
      setLoading(true);
      try {
        const { data, error: err } = await supabase
          .from('socios')
          .update(changes)
          .eq('id', socioId)
          .select()
          .single();

        if (err) throw err;
        return data;
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Update error';
        setError(message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  return { update, loading, error };
}

// Hook: Obtener membresías de un socio
export function useMembresias(socioId: string) {
  const [membresias, setMembresias] = useState<Membresia[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetch = async () => {
      try {
        const { data, error: err } = await supabase
          .from('membresias')
          .select('*')
          .eq('socio_id', socioId)
          .order('fecha_inicio', { ascending: false });

        if (err) throw err;
        setMembresias(data || []);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Fetch error');
      } finally {
        setLoading(false);
      }
    };

    if (socioId) fetch();
  }, [socioId]);

  return { membresias, loading, error };
}

// Hook: Real-time subscription (Realtime updates)
export function useRealtimeSocios() {
  const [newCheckins, setNewCheckins] = useState<number>(0);

  useEffect(() => {
    const tenantId = getTenantFromStorage();
    if (!tenantId) return;

    const subscription = supabase
      .channel(`public:asistencias:tenant_id=eq.${tenantId}`)
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'asistencias',
          filter: `tenant_id=eq.${tenantId}`,
        },
        (payload) => {
          setNewCheckins((prev) => prev + 1);
          // Aquí puedes disparar notificaciones o actualizar estado
        },
      )
      .subscribe();

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  return { newCheckins };
}
