// app/(app)/layout.tsx
import React from 'react';
import { Sidebar } from '@/components/layout/Sidebar';
import { Header } from '@/components/layout/Header';

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen bg-dark-bg">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 flex flex-col ml-sidebar-width">
        {/* Header */}
        <Header />

        {/* Content */}
        <main className="flex-1 overflow-y-auto mt-16 p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
