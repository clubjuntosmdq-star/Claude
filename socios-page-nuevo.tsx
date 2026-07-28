// app/(app)/socios/nuevo/page.tsx
'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { SocioForm } from '@/components/forms/SocioForm';

export default function NuevoSocioPage() {
  const router = useRouter();

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <Link href="/socios" className="text-primary hover:text-opacity-80 mb-4 inline-block">
          ← Volver al listado
        </Link>
        <h1 className="text-3xl font-bold text-dark-text">Nuevo Socio</h1>
        <p className="text-dark-text opacity-70 mt-1">Registra un nuevo miembro en el gimnasio</p>
      </div>

      {/* Formulario */}
      <div className="max-w-2xl">
        <SocioForm
          onSuccess={() => {
            router.push('/socios');
            // Toast de éxito aquí
          }}
        />
      </div>
    </div>
  );
}
