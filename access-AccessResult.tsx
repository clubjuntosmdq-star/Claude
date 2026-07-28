// components/access/AccessResult.tsx
'use client';

interface AccessResultProps {
  result: {
    status: 'permitido' | 'denegado';
    motivo?: string;
    socio?: { id: string; nombre: string; estado: string };
    timestamp: Date;
  };
  kiosk?: boolean;
}

export function AccessResult({ result, kiosk }: AccessResultProps) {
  const isPermitted = result.status === 'permitido';

  return (
    <div
      className={`w-full max-w-md p-8 rounded-2xl text-center ${
        isPermitted
          ? 'bg-success bg-opacity-20 border-4 border-success'
          : 'bg-danger bg-opacity-20 border-4 border-danger'
      }`}
    >
      {/* Icono grande */}
      <div className={`text-6xl mb-4 ${isPermitted ? 'text-success' : 'text-danger'}`}>
        {isPermitted ? '✅' : '❌'}
      </div>

      {/* Status */}
      <h2 className={`text-3xl font-bold mb-2 ${isPermitted ? 'text-success' : 'text-danger'}`}>
        {isPermitted ? '¡Bienvenido!' : 'Acceso Denegado'}
      </h2>

      {/* Nombre del socio */}
      {result.socio && (
        <p className={`text-2xl font-semibold mb-4 ${isPermitted ? 'text-dark-text' : 'text-dark-text opacity-70'}`}>
          {result.socio.nombre}
        </p>
      )}

      {/* Motivo si está denegado */}
      {!isPermitted && result.motivo && (
        <div className="bg-dark-bg bg-opacity-50 rounded-lg p-4 mb-4">
          <p className="text-sm text-dark-text font-medium">{result.motivo}</p>
        </div>
      )}

      {/* Hora */}
      <p className={`text-sm ${isPermitted ? 'text-dark-text opacity-70' : 'text-dark-text opacity-60'}`}>
        {result.timestamp.toLocaleTimeString('es-AR')}
      </p>

      {/* Animación de éxito */}
      {isPermitted && (
        <div className="mt-6 flex justify-center gap-1">
          <div className="w-3 h-3 bg-success rounded-full animate-bounce" />
          <div className="w-3 h-3 bg-success rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
          <div className="w-3 h-3 bg-success rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
        </div>
      )}
    </div>
  );
}
