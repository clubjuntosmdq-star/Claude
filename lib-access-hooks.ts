// lib/hooks/useAccess.ts
'use client';

import { useState, useCallback } from 'react';

export interface AccessValidationResult {
  permitido: boolean;
  motivo?: string;
  socio?: {
    id: string;
    nombre: string;
    estado: string;
  };
}

export function useAccess() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const validate = useCallback(
    async (qr?: string, dni?: string): Promise<AccessValidationResult | null> => {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch('/api/access/validate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ qr, dni }),
        });

        if (!response.ok) throw new Error('Error en validación');

        const data = await response.json();
        return data;
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Error desconocido';
        setError(message);
        return null;
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  return { validate, loading, error };
}

export function useAccessLogs() {
  const [logs, setLogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchLogs = useCallback(async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/access/logs');
      if (response.ok) {
        const data = await response.json();
        setLogs(data);
      }
    } catch (err) {
      console.error('Error fetching logs:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  return { logs, loading, fetchLogs };
}
