// components/forms/SocioForm.tsx
'use client';

import { useState } from 'react';
import { useCreateSocio, useUpdateSocio } from '@/lib/hooks';
import type { Socio } from '@/types';

interface SocioFormProps {
  socio?: Socio;
  onSuccess?: () => void;
}

export function SocioForm({ socio, onSuccess }: SocioFormProps) {
  const { create, loading: createLoading } = useCreateSocio();
  const { update, loading: updateLoading } = useUpdateSocio();
  const [error, setError] = useState<string | null>(null);

  const isEditing = !!socio;
  const loading = createLoading || updateLoading;

  const [formData, setFormData] = useState<Partial<Socio>>(
    socio || {
      nombre_completo: '',
      email: '',
      telefono: '',
      documento: '',
      fecha_nacimiento: '',
      direccion: '',
      estado: 'activo',
    },
  );

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    try {
      if (isEditing && socio) {
        await update(socio.id, formData);
      } else {
        await create(formData as any);
      }
      onSuccess?.();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al guardar');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="card space-y-6">
      {error && (
        <div className="bg-danger bg-opacity-10 border border-danger text-danger rounded p-3">
          {error}
        </div>
      )}

      {/* Nombre Completo */}
      <div>
        <label className="block text-sm font-medium text-dark-text mb-2">Nombre Completo *</label>
        <input
          type="text"
          name="nombre_completo"
          value={formData.nombre_completo || ''}
          onChange={handleChange}
          required
          className="w-full px-4 py-2 bg-dark-bg border border-dark-border rounded-lg text-dark-text focus:outline-none focus:border-primary"
          placeholder="Juan Pérez García"
        />
      </div>

      {/* Documento */}
      <div>
        <label className="block text-sm font-medium text-dark-text mb-2">Documento (DNI/Pasaporte) *</label>
        <input
          type="text"
          name="documento"
          value={formData.documento || ''}
          onChange={handleChange}
          required
          className="w-full px-4 py-2 bg-dark-bg border border-dark-border rounded-lg text-dark-text focus:outline-none focus:border-primary"
          placeholder="12345678"
        />
      </div>

      {/* Email */}
      <div>
        <label className="block text-sm font-medium text-dark-text mb-2">Email</label>
        <input
          type="email"
          name="email"
          value={formData.email || ''}
          onChange={handleChange}
          className="w-full px-4 py-2 bg-dark-bg border border-dark-border rounded-lg text-dark-text focus:outline-none focus:border-primary"
          placeholder="juan@example.com"
        />
      </div>

      {/* Teléfono */}
      <div>
        <label className="block text-sm font-medium text-dark-text mb-2">Teléfono</label>
        <input
          type="tel"
          name="telefono"
          value={formData.telefono || ''}
          onChange={handleChange}
          className="w-full px-4 py-2 bg-dark-bg border border-dark-border rounded-lg text-dark-text focus:outline-none focus:border-primary"
          placeholder="+54 9 2236123456"
        />
      </div>

      {/* Fecha de Nacimiento */}
      <div>
        <label className="block text-sm font-medium text-dark-text mb-2">Fecha de Nacimiento</label>
        <input
          type="date"
          name="fecha_nacimiento"
          value={formData.fecha_nacimiento || ''}
          onChange={handleChange}
          className="w-full px-4 py-2 bg-dark-bg border border-dark-border rounded-lg text-dark-text focus:outline-none focus:border-primary"
        />
      </div>

      {/* Dirección */}
      <div>
        <label className="block text-sm font-medium text-dark-text mb-2">Dirección</label>
        <input
          type="text"
          name="direccion"
          value={formData.direccion || ''}
          onChange={handleChange}
          className="w-full px-4 py-2 bg-dark-bg border border-dark-border rounded-lg text-dark-text focus:outline-none focus:border-primary"
          placeholder="Calle 123, Apto 4B"
        />
      </div>

      {/* Estado */}
      <div>
        <label className="block text-sm font-medium text-dark-text mb-2">Estado</label>
        <select
          name="estado"
          value={formData.estado || 'activo'}
          onChange={handleChange}
          className="w-full px-4 py-2 bg-dark-bg border border-dark-border rounded-lg text-dark-text focus:outline-none focus:border-primary"
        >
          <option value="activo">Activo</option>
          <option value="inactivo">Inactivo</option>
          <option value="suspendido">Suspendido</option>
          <option value="baja_solicitada">Solicita Baja</option>
        </select>
      </div>

      {/* Botones */}
      <div className="flex gap-3 pt-6 border-t border-dark-border">
        <button
          type="submit"
          disabled={loading}
          className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-opacity-80 disabled:opacity-50 transition-colors"
        >
          {loading ? 'Guardando...' : isEditing ? 'Actualizar' : 'Crear'}
        </button>
        <button
          type="button"
          onClick={() => window.history.back()}
          className="px-6 py-2 bg-dark-border text-dark-text rounded-lg hover:bg-opacity-80"
        >
          Cancelar
        </button>
      </div>
    </form>
  );
}
