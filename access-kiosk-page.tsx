// app/(app)/access/kiosk/page.tsx
'use client';

import { useState } from 'react';
import { AccessResult } from '@/components/access/AccessResult';
import { NumericKeypad } from '@/components/access/NumericKeypad';

type ScanResult = {
  status: 'permitido' | 'denegado';
  motivo?: string;
  socio?: { id: string; nombre: string; estado: string };
  timestamp: Date;
};

export default function AccessKioskPage() {
  const [dni, setDni] = useState('');
  const [lastResult, setLastResult] = useState<ScanResult | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleKeyPress = (key: string) => {
    if (key === 'DEL') {
      setDni(dni.slice(0, -1));
    } else if (key === 'OK') {
      handleValidate();
    } else {
      if (dni.length < 10) {
        setDni(dni + key);
      }
    }
  };

  const handleValidate = async () => {
    if (!dni || dni.length < 8) {
      setLastResult({
        status: 'denegado',
        motivo: 'DNI inválido',
        timestamp: new Date(),
      });
      return;
    }

    setIsProcessing(true);

    try {
      const response = await fetch('/api/access/validate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ dni }),
      });

      const data = await response.json();

      setLastResult({
        status: data.permitido ? 'permitido' : 'denegado',
        motivo: data.motivo,
        socio: data.socio,
        timestamp: new Date(),
      });

      // Resetear después de 3 segundos
      setTimeout(() => {
        setDni('');
        setIsProcessing(false);
        setLastResult(null);
      }, 3000);
    } catch (error) {
      setLastResult({
        status: 'denegado',
        motivo: 'Error en el sistema',
        timestamp: new Date(),
      });
      setTimeout(() => {
        setDni('');
        setIsProcessing(false);
      }, 3000);
    }
  };

  return (
    <div className="flex h-screen bg-dark-bg overflow-hidden">
      {/* Pantalla completa tipo tótem */}
      <div className="flex-1 flex flex-col items-center justify-center p-8">
        {/* Logo */}
        <div className="text-6xl mb-8">🏋️</div>

        {/* Título */}
        <h1 className="text-5xl font-bold text-primary mb-2 text-center">Acceso al Gimnasio</h1>
        <p className="text-2xl text-dark-text opacity-70 mb-12 text-center">Ingresa tu DNI</p>

        {/* Display DNI */}
        <div className="w-full max-w-md mb-8">
          <div className="bg-dark-bg-secondary border-4 border-primary rounded-2xl p-8 text-center">
            <input
              type="text"
              value={dni}
              readOnly
              placeholder="_ _ _ _ _ _ _ _"
              className="w-full text-4xl font-mono bg-transparent text-primary text-center placeholder-dark-border focus:outline-none"
            />
          </div>
        </div>

        {/* Resultado */}
        {lastResult && <AccessResult result={lastResult} kiosk />}

        {isProcessing && !lastResult && (
          <div className="mt-8 text-center">
            <div className="w-20 h-20 border-6 border-dark-border border-t-primary rounded-full animate-spin mx-auto mb-6" />
            <p className="text-2xl text-dark-text opacity-70">Validando...</p>
          </div>
        )}

        {!lastResult && !isProcessing && (
          <>
            {/* Keypad */}
            <div className="mt-12 w-full max-w-md">
              <NumericKeypad onKeyPress={handleKeyPress} />
            </div>

            {/* Info */}
            <div className="mt-12 text-center text-dark-text opacity-60 text-lg">
              <p>Ingresa los 8 dígitos de tu DNI</p>
              <p className="text-sm mt-2">Presiona OK cuando termines</p>
            </div>
          </>
        )}
      </div>

      {/* Footer con fecha/hora */}
      <div className="fixed bottom-0 left-0 right-0 bg-dark-bg-secondary border-t border-dark-border p-4 flex justify-between items-center">
        <div className="text-dark-text opacity-70">
          <p className="text-lg font-semibold">{new Date().toLocaleTimeString('es-AR')}</p>
          <p className="text-sm">{new Date().toLocaleDateString('es-AR')}</p>
        </div>
        <a href="/dashboard" className="px-6 py-2 bg-dark-border text-dark-text rounded-lg hover:bg-opacity-80">
          ← Atrás
        </a>
      </div>
    </div>
  );
}
