// components/layout/Sidebar.tsx
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTenant } from '@/lib/hooks';

const MENU_ITEMS = [
  {
    label: 'Dashboard',
    href: '/dashboard',
    icon: '📊',
    children: [],
  },
  {
    label: 'Socios',
    href: '/socios',
    icon: '👥',
    children: [
      { label: 'Listado', href: '/socios' },
      { label: 'Nuevo', href: '/socios/nuevo' },
      { label: 'CRM', href: '/socios/crm' },
    ],
  },
  {
    label: 'Ventas',
    href: '/ventas',
    icon: '💳',
    children: [
      { label: 'POS', href: '/ventas/pos' },
      { label: 'Caja', href: '/ventas/caja' },
    ],
  },
  {
    label: 'Membresías',
    href: '/membresias',
    icon: '🎫',
    children: [],
  },
  {
    label: 'Clases',
    href: '/clases',
    icon: '📅',
    children: [],
  },
  {
    label: 'Entrenamiento',
    href: '/entrenamiento',
    icon: '💪',
    children: [],
  },
  {
    label: 'Ajustes',
    href: '/settings',
    icon: '⚙️',
    children: [
      { label: 'General', href: '/settings/general' },
      { label: 'Health Score', href: '/settings/health-score' },
      { label: 'Equipo', href: '/settings/equipo' },
    ],
  },
];

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const [openMenus, setOpenMenus] = useState<string[]>(['Socios', 'Ajustes']);
  const pathname = usePathname();
  const { tenant } = useTenant();

  const toggleMenu = (label: string) => {
    setOpenMenus((prev) =>
      prev.includes(label)
        ? prev.filter((m) => m !== label)
        : [...prev, label],
    );
  };

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + '/');

  return (
    <aside
      className={`fixed left-0 top-0 h-screen bg-dark-bg-secondary border-r border-dark-border transition-all duration-300 flex flex-col ${
        collapsed ? 'w-sidebar-width-collapsed' : 'w-sidebar-width'
      }`}
    >
      {/* Logo & Collapse Button */}
      <div className="p-4 border-b border-dark-border flex items-center justify-between">
        {!collapsed && (
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white text-lg font-bold">
              G
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-bold text-dark-text">GYM</span>
              <span className="text-xs text-dark-text opacity-70">SaaS</span>
            </div>
          </div>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-1 hover:bg-dark-border rounded transition-colors"
          title={collapsed ? 'Expandir' : 'Contraer'}
        >
          {collapsed ? '→' : '←'}
        </button>
      </div>

      {/* Tenant Info */}
      {!collapsed && tenant && (
        <div className="px-4 py-3 border-b border-dark-border bg-dark-bg opacity-80">
          <p className="text-xs text-dark-text opacity-70">Club</p>
          <p className="text-sm font-semibold text-dark-text truncate">{tenant.nombre}</p>
          <span className="inline-block mt-1 px-2 py-1 bg-primary bg-opacity-20 text-primary rounded text-xs">
            {tenant.plan.toUpperCase()}
          </span>
        </div>
      )}

      {/* Navigation Menu */}
      <nav className="flex-1 overflow-y-auto px-2 py-4">
        {MENU_ITEMS.map((item) => (
          <div key={item.label}>
            {/* Menu Item */}
            <button
              onClick={() => item.children.length > 0 && toggleMenu(item.label)}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors mb-1 ${
                isActive(item.href)
                  ? 'bg-primary bg-opacity-20 text-primary'
                  : 'text-dark-text hover:bg-dark-border'
              } ${collapsed && 'justify-center'}`}
              title={collapsed ? item.label : undefined}
            >
              <span className="text-lg">{item.icon}</span>
              {!collapsed && (
                <>
                  <span className="flex-1 text-left text-sm font-medium">{item.label}</span>
                  {item.children.length > 0 && (
                    <span className={`text-xs transition-transform ${openMenus.includes(item.label) ? 'rotate-180' : ''}`}>
                      ▼
                    </span>
                  )}
                </>
              )}
            </button>

            {/* Submenu */}
            {!collapsed && item.children.length > 0 && openMenus.includes(item.label) && (
              <div className="pl-8 space-y-1 mb-2">
                {item.children.map((child) => (
                  <Link
                    key={child.href}
                    href={child.href}
                    className={`block px-3 py-2 rounded text-sm transition-colors ${
                      isActive(child.href)
                        ? 'bg-primary bg-opacity-20 text-primary'
                        : 'text-dark-text opacity-70 hover:opacity-100'
                    }`}
                  >
                    {child.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
        ))}
      </nav>

      {/* Footer */}
      {!collapsed && (
        <div className="p-4 border-t border-dark-border text-xs text-dark-text opacity-60">
          <p>v0.1.0 (MVP)</p>
          <p className="mt-1">Fase 1: Socios</p>
        </div>
      )}
    </aside>
  );
}
