// components/access/QRScanner.tsx
'use client';

import { useEffect, useRef } from 'react';

interface QRScannerProps {
  onScan: (qrValue: string) => void;
  disabled?: boolean;
}

export function QRScanner({ onScan, disabled }: QRScannerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (disabled) return;

    const startCamera = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'environment', width: { ideal: 1280 }, height: { ideal: 720 } },
        });

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.play();

          // Iniciar lectura de QR
          scanQRCode();
        }
      } catch (error) {
        console.error('Error accediendo a la cámara:', error);
      }
    };

    const scanQRCode = () => {
      const canvas = canvasRef.current;
      const video = videoRef.current;

      if (!canvas || !video) return;

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const scan = async () => {
        if (video.readyState === video.HAVE_ENOUGH_DATA) {
          canvas.width = video.videoWidth;
          canvas.height = video.videoHeight;
          ctx.drawImage(video, 0, 0);

          // Simulación: detectar patrón QR simple
          // En producción, usar librería: jsQR, QrScanner, etc
          const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
          const qrValue = detectQRPattern(imageData);

          if (qrValue) {
            onScan(qrValue);
            return;
          }
        }

        if (!disabled) {
          requestAnimationFrame(scan);
        }
      };

      scan();
    };

    startCamera();

    return () => {
      if (videoRef.current?.srcObject) {
        const tracks = (videoRef.current.srcObject as MediaStream).getTracks();
        tracks.forEach((track) => track.stop());
      }
    };
  }, [disabled, onScan]);

  // Simulación básica de detección QR
  const detectQRPattern = (imageData: ImageData) => {
    // En producción, usar jsQR o similar
    // Por ahora, retorna null (el escaneo real necesita una librería)
    return null;
  };

  return (
    <div className="relative w-full max-w-md">
      {/* Video Stream */}
      <video
        ref={videoRef}
        className="w-full rounded-lg border-4 border-primary bg-black"
        playsInline
      />

      {/* Canvas (oculto, solo para procesamiento) */}
      <canvas ref={canvasRef} style={{ display: 'none' }} />

      {/* Overlay de scanning */}
      <div className="absolute inset-0 rounded-lg border-4 border-primary">
        {/* Esquinas del recuadro */}
        <div className="absolute top-4 left-4 w-8 h-8 border-l-4 border-t-4 border-primary" />
        <div className="absolute top-4 right-4 w-8 h-8 border-r-4 border-t-4 border-primary" />
        <div className="absolute bottom-4 left-4 w-8 h-8 border-l-4 border-b-4 border-primary" />
        <div className="absolute bottom-4 right-4 w-8 h-8 border-r-4 border-b-4 border-primary" />

        {/* Línea de escaneo animada */}
        <div className="absolute top-1/2 left-0 right-0 h-1 bg-primary opacity-50 animate-pulse" />
      </div>

      {/* Instrucciones */}
      <p className="text-center text-dark-text opacity-70 mt-4">
        Posiciona el QR dentro del recuadro
      </p>
    </div>
  );
}
