// app/layout.tsx
import React from 'react';
import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Gym SaaS',
  description: 'Sistema de gestión para gimnasios y clubes deportivos',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className="bg-dark-bg text-dark-text">
        {/* Providers (Auth, Toast, etc) */}
        {children}
      </body>
    </html>
  );
}
