# 🎨 Fase 1a: Layout, Sidebar, Header y Dashboard - ENTREGADO

**Estado:** ✅ Completo  
**Archivos:** 9 nuevos componentes + 1 API route  
**Tiempo estimado de integración:** 10 min  

---

## 📦 Archivos Generados

### **Componentes de Layout (2)**
```
components/layout/Sidebar.tsx
  ├─ Navegación colapsable (click ← para contraer)
  ├─ Acordeones: Dashboard, Socios, Ventas, Membresías, Clases, Entrenamiento, Ajustes
  ├─ Info del tenant (nombre, plan)
  └─ Responsive (hidden en mobile)

components/layout/Header.tsx
  ├─ Avatar usuario + nombre + rol
  ├─ Selector de idioma (ES/EN)
  ├─ Campana de notificaciones (contador: 3)
  ├─ Toggle tema (☀️/🌙)
  └─ Fixed top, responsive
```

### **Componentes del Dashboard (3)**
```
components/dashboard/KpiCard.tsx
  ├─ Tarjeta individual con número, label, icono
  ├─ Colores: primary/success/warning/danger
  ├─ Tendencia opcional (↑/↓ con %)
  └─ Reutilizable

components/dashboard/DatePicker.tsx
  ├─ Selector de fecha diaria (◀ Hoy ▶)
  ├─ Deshabilitado para fechas futuras
  ├─ Formato: "Viernes, 28 de julio"
  └─ Callback onDateChange

components/dashboard/StatsDashboard.tsx
  ├─ Grid de 6 KPIs (responsive: 1 col → 2 → 4)
  ├─ Usa hook useDashboardStats()
  ├─ Estado: loading/error/data
  └─ Spinner durante carga
```

### **Componentes Comunes (1)**
```
components/common/Spinner.tsx
  └─ Indicador de carga (animado, azul)
```

### **Páginas (2)**
```
app/(app)/layout.tsx
  ├─ Layout autenticado con Sidebar + Header
  ├─ Margen izquierdo dinámico (ml-sidebar-width)
  └─ Main content scrolleable

app/(app)/dashboard/page.tsx
  ├─ Título + descripción
  ├─ DatePicker
  ├─ StatsDashboard (6 KPIs)
  ├─ 3 botones de acción rápida (QR, Nuevo Socio, Venta)
  └─ Feed de actividad reciente (placeholder)
```

### **API Route (1)**
```
app/(app)/api/stats/route.ts
  ├─ GET /api/stats
  ├─ Header: X-Tenant-ID (multi-tenant)
  ├─ Retorna: DashboardStats (6 métricas)
  ├─ Queries Supabase optimizadas (count)
  └─ Manejo de errores 401/500
```

---

## 🔌 Integración (Paso a Paso)

### **1. Copiar componentes al proyecto**

```bash
# Desde scratchpad → tu proyecto local
gym-saas/
├── components/layout/
│   ├── Sidebar.tsx        ← copiar
│   └── Header.tsx         ← copiar
├── components/dashboard/
│   ├── KpiCard.tsx        ← copiar
│   ├── DatePicker.tsx     ← copiar
│   └── StatsDashboard.tsx ← copiar
└── components/common/
    └── Spinner.tsx        ← copiar
```

### **2. Crear carpeta app/(app) y archivos**

```bash
mkdir -p app/(app)/api/stats
touch app/(app)/layout.tsx
touch app/(app)/dashboard/page.tsx
touch app/(app)/api/stats/route.ts
```

Copiar contenido de:
- `app-app-layout.tsx` → `app/(app)/layout.tsx`
- `app-dashboard-page.tsx` → `app/(app)/dashboard/page.tsx`
- `api-stats-route.ts` → `app/(app)/api/stats/route.ts`

### **3. Ajustar imports (si es necesario)**

Todos los imports son relativos con `@/`:
```typescript
import { Sidebar } from '@/components/layout/Sidebar';
import { useTenant } from '@/lib/hooks';
```

Si tu `tsconfig.json` tiene alias configurados (ya debería), esto funcionará.

### **4. Agregar Tailwind CSS variables**

En `styles/globals.css`, asegúrate de tener:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --color-dark-bg: #0a0e27;
  --color-dark-bg-secondary: #141829;
  --color-dark-border: #1f2340;
  --color-dark-text: #e4e6eb;
  --color-primary: #3b82f6;
  --color-success: #10b981;
  --color-warning: #f97316;
  --color-danger: #ef4444;
  --color-info: #06b6d4;
}

body {
  @apply bg-dark-bg text-dark-text;
}

.card {
  @apply bg-dark-bg-secondary border border-dark-border rounded-lg p-6 shadow-card;
}

.card:hover {
  @apply shadow-card-hover;
}
```

### **5. Instalar date-fns (si no está)**

```bash
npm install date-fns
```

### **6. Ejecutar dev server**

```bash
npm run dev
```

---

## 🧪 Testing Checklist

- [ ] http://localhost:3000/dashboard carga sin errores
- [ ] Sidebar visible con acordeones (Socios, Ajustes, etc)
- [ ] Click ← en Sidebar → collapsa (ancho reduce a ~80px)
- [ ] Header visible: avatar, idioma, notificaciones, tema
- [ ] DatePicker: flechas ◀ ▶ funcionan, botón "Hoy" aparece si no es hoy
- [ ] KPI Cards muestran: socios activos, nuevos mes, check-ins, etc
- [ ] Spinner aparece mientras stats carga
- [ ] 3 botones Quick Actions: QR, Nuevo Socio, Venta
- [ ] Activity Feed muestra eventos placeholder
- [ ] Responsive en mobile (sidebar hidden, toggle visible)

---

## 🔄 Realtime Updates (Fase 1b+)

Actualmente los KPIs se cargan al montar el componente.

**Para agregar updates en vivo:**

1. Usar `useRealtimeSocios()` hook (ya existe en lib/hooks.ts)
2. Refetch stats cada 30s con setInterval
3. O usar Supabase Realtime: `.on('INSERT', ...)` en asistencias

---

## 📊 Vista General (Después de integrar)

```
┌─────────────────────────────────────────┐
│ 📊 GYM SaaS          🌐 ES  🔔 ☀️ 👤  │ ← Header
├──────────┬──────────────────────────────┤
│ Dashboard│ Dashboard (ONG Club)          │
│ Socios ▼ │                              │
│ Ventas   │ Date Picker: Hoy ▶           │
│ Membr.   │                              │
│ Clases   │ ┌──────┬──────┬──────┬──────┐│
│ Entrenam.│ │ Activos    │ Nuevos       ││
│ Ajustes▼ │ │ 145       │ 8            ││
│          │ ├──────┼──────┼──────┼──────┤│
│ v0.1.0   │ │ Check-ins  │ Baja         ││
│ Fase 1   │ │ 42        │ 3            ││
│          │ ├──────┼──────┼──────┼──────┤│
└──────────┤ │ Por Vencer │ Vencidas     ││
           │ │ 12        │ 0            ││
           │ └──────┴──────┴──────┴──────┘│
           │                              │
           │ [📱 Escanear QR]             │
           │ [➕ Nuevo Socio]             │
           │ [💳 Registrar Venta]         │
           │                              │
           │ ✅ Juan - Check-in (hace 5m) │
           │ 💳 Venta Plan Mensual (15m)  │
           │ ⚠️ Membresía próxima a vencer│
           │                              │
└───────────┴──────────────────────────────┘
```

---

## 🚀 Próxima Fase (1b): Módulo Socios

Después de que verifiques que el Dashboard funciona:

- [ ] Listado de Socios (tabla filtrable)
- [ ] Búsqueda por nombre/email/documento
- [ ] Filtros: estado (activo/inactivo), plan, con/sin deuda
- [ ] Ficha del Socio (tabs: Info, Membresías, Asistencias, Notas)
- [ ] Crear/Editar Socio
- [ ] Health Score (cálculo en tiempo real)

---

## ✅ Resumen

**Lo que está listo:**
- ✅ Layout autenticado (Sidebar + Header)
- ✅ Dashboard con 6 KPIs
- ✅ DatePicker para seleccionar fecha
- ✅ API Route para stats (multi-tenant)
- ✅ Tema oscuro completo
- ✅ Responsive (mobile + desktop)

**Lo que sigue:**
- 📋 Módulo Socios (Fase 1b)
- 🔐 Control de Acceso QR (Fase 2)
- 💳 Ventas + Caja (Fase 3)

---

**¿Confirmás que integraste todos los archivos?** 

Cuando veas el Dashboard funcionando en http://localhost:3000/dashboard, avisá y pasamos a **Fase 1b: Módulo Socios** 🚀
