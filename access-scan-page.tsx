// app/(app)/access/scan/page.tsx
'use client';

import { useState, useRef, useEffect } from 'react';
import { QRScanner } from '@/components/access/QRScanner';
import { AccessResult } from '@/components/access/AccessResult';

type ScanResult = {
  status: 'permitido' | 'denegado';
  motivo?: string;
  socio?: {
    id: string;
    nombre: string;
    estado: string;
  };
  timestamp: Date;
};

export default function AccessScanPage() {
  const [lastResult, setLastResult] = useState<ScanResult | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleQRScanned = async (qrValue: string) => {
    if (isProcessing) return;
    setIsProcessing(true);

    try {
      // Llamar a API de validación
      const response = await fetch('/api/access/validate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ qr: qrValue }),
      });

      const data = await response.json();

      setLastResult({
        status: data.permitido ? 'permitido' : 'denegado',
        motivo: data.motivo,
        socio: data.socio,
        timestamp: new Date(),
      });

      // Sonido de feedback
      playSound(data.permitido ? 'success' : 'error');

      // Resetear escáner después de 3 segundos
      setTimeout(() => {
        setIsProcessing(false);
        setLastResult(null);
      }, 3000);
    } catch (error) {
      console.error('Error en validación:', error);
      setLastResult({
        status: 'denegado',
        motivo: 'Error en el sistema',
        timestamp: new Date(),
      });
      playSound('error');
      setTimeout(() => setIsProcessing(false), 3000);
    }
  };

  const playSound = (type: 'success' | 'error') => {
    // Beep simple (sin archivo externo)
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();

    oscillator.connect(gain);
    gain.connect(audioContext.destination);

    if (type === 'success') {
      oscillator.frequency.value = 800;
      gain.gain.setValueAtTime(0.1, audioContext.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 0.1);
    } else {
      oscillator.frequency.value = 400;
      gain.gain.setValueAtTime(0.1, audioContext.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);
      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 0.2);
    }
  };

  return (
    <div className="flex h-screen bg-dark-bg">
      {/* Panel Escáner */}
      <div className="flex-1 flex flex-col items-center justify-center p-6">
        <h1 className="text-4xl font-bold text-primary mb-2">Escáner QR</h1>
        <p className="text-dark-text opacity-70 mb-8">Escanea el código QR del socio</p>

        <QRScanner onScan={handleQRScanned} disabled={isProcessing} />

        {/* Resultado */}
        {lastResult && <AccessResult result={lastResult} />}

        {isProcessing && !lastResult && (
          <div className="mt-8 text-center">
            <div className="w-12 h-12 border-4 border-dark-border border-t-primary rounded-full animate-spin mx-auto mb-4" />
            <p className="text-dark-text opacity-70">Validando...</p>
          </div>
        )}
      </div>

      {/* Panel de Info (Right Sidebar) */}
      <div className="w-80 bg-dark-bg-secondary border-l border-dark-border p-6 flex flex-col justify-between">
        <div>
          <h2 className="text-xl font-bold text-dark-text mb-6">Estadísticas Hoy</h2>

          <div className="space-y-4">
            <div className="p-4 bg-dark-bg rounded-lg">
              <p className="text-3xl font-bold text-success">42</p>
              <p className="text-xs text-dark-text opacity-70 mt-1">Check-ins exitosos</p>
            </div>

            <div className="p-4 bg-dark-bg rounded-lg">
              <p className="text-3xl font-bold text-danger">3</p>
              <p className="text-xs text-dark-text opacity-70 mt-1">Accesos denegados</p>
            </div>

            <div className="p-4 bg-dark-bg rounded-lg">
              <p className="text-3xl font-bold text-warning">5</p>
              <p className="text-xs text-dark-text opacity-70 mt-1">Membresías vencidas hoy</p>
            </div>
          </div>
        </div>

        {/* Botones Quick */}
        <div className="space-y-2 pt-6 border-t border-dark-border">
          <a
            href="/dashboard"
            className="block w-full px-4 py-3 bg-dark-border text-dark-text rounded-lg text-center hover:bg-opacity-80 transition-colors"
          >
            Dashboard
          </a>
          <a
            href="/access/kiosk"
            className="block w-full px-4 py-3 bg-primary text-white rounded-lg text-center hover:bg-opacity-80 transition-colors"
          >
            Modo Kiosco DNI
          </a>
        </div>
      </div>
    </div>
  );
}
