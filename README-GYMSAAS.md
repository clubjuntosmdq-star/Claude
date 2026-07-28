# 🏋️ Gym SaaS - Sistema de Gestión Multi-tenant para Gimnasios

**Estado:** Fase 1 (Estructura Base + Socios + Dashboard)

**Próxima fase:** Control de Acceso QR + DNI

---

## 📦 Lo que ya creé para ti

### 1. **Schema PostgreSQL** (`gym-saas-schema.sql`)
- ✅ 10 tablas base (tenants, socios, planes, membresías, asistencias, etc)
- ✅ Row Level Security (RLS) habilitado → multi-tenant seguro
- ✅ Índices de optimización
- ✅ Datos de ejemplo (tenant ONG Club, planes, health score config)
- ✅ Ejecutable directamente en Supabase SQL Editor

### 2. **Configuración Next.js + Tailwind**
- ✅ `package.json` - deps (React 18, Next.js 14, Supabase, TailwindCSS)
- ✅ `next.config.js` - multi-tenant (subdominio como tenant_id)
- ✅ `tailwind.config.js` - tema oscuro (azul-marino, acentos)
- ✅ `tsconfig.json` - path aliases (@/lib, @/components, etc)
- ✅ `.env.example` - variables necesarias

### 3. **Autenticación Multi-tenant** (`lib/auth.ts`)
- ✅ Login/logout por email + password
- ✅ Detección de tenant por subdominio o localStorage
- ✅ RLS policies para aislar datos por tenant
- ✅ Roles (admin, staff, recepcion, trainer)

### 4. **Hooks React Custom** (`lib/hooks.ts`)
- ✅ `useAuth()` - usuario actual
- ✅ `useTenant()` - tenant activo
- ✅ `useSocios()` - listar socios con filtros
- ✅ `useSocio()` - obtener socio individual
- ✅ `useDashboardStats()` - KPIs en vivo
- ✅ `useCreateSocio()`, `useUpdateSocio()` - CRUD
- ✅ `useMembresias()` - membresías del socio
- ✅ `useRealtimeSocios()` - actualizaciones en vivo (Realtime)

### 5. **Types TypeScript** (`types/index.ts`)
- ✅ Interfaces para todas las entidades (Socio, Membresia, etc)
- ✅ DTOs de respuesta (DashboardStats, etc)
- ✅ Tipos genéricos (ApiResponse, PaginatedResponse)

---

## 🗂️ Estructura de Directorios

```
gym-saas/
├── app/
│   ├── (auth)/           # Login, registro
│   ├── (app)/            # Dashboard, socios (con autenticación)
│   │   ├── dashboard/
│   │   ├── socios/
│   │   ├── settings/
│   │   └── api/          # Rutas API internas
│   └── layout.tsx        # Layout raíz
├── components/
│   ├── layout/           # Sidebar, Header
│   ├── dashboard/        # KPIs, stats
│   ├── socios/           # Listado, ficha, formulario
│   ├── forms/            # Formularios
│   └── common/           # Reutilizables
├── lib/
│   ├── supabase.ts       # Cliente Supabase
│   ├── auth.ts           # Autenticación multi-tenant
│   └── hooks.ts          # React hooks
├── types/
│   └── index.ts          # TypeScript interfaces
├── styles/
│   └── globals.css       # TailwindCSS + vars tema
└── .env.local            # Variables (NUNCA commitear)
```

---

## ✅ Checklist para empezar

- [ ] Crear cuenta Supabase (gratis)
- [ ] Crear proyecto Supabase
- [ ] Ejecutar `gym-saas-schema.sql` en Supabase
- [ ] Copiar credenciales a `.env.local`
- [ ] `npm install`
- [ ] `npm run dev`
- [ ] Crear componentes Layout (Sidebar, Header)
- [ ] Crear página Dashboard con KPIs
- [ ] Crear módulo Socios (listado + ficha)

---

## 🎯 Arquitectura (Decisiones tomadas)

| Aspecto | Elegido | Por qué |
|---------|---------|--------|
| **Database** | Supabase (Postgres managed) | Gratis, Auth + Realtime, RLS built-in |
| **Frontend** | Next.js 14 + App Router | SSR, API routes, tipo seguro, rápido |
| **Auth** | NextAuth.js + Supabase | OAuth-ready, sesiones seguras, multi-tenant fácil |
| **Styling** | Tailwind + CSS variables | Tema oscuro/claro sin esfuerzo, consiste |
| **State** | Zustand (lightweight) | Menos boilerplate que Redux |
| **Real-time** | Supabase Realtime | WebSocket, contador de check-ins en vivo |
| **Pagos** | Manual primero, API después | MVP rápido sin Mercado Pago hasta Fase 3 |

---

## 📋 Archivos en este scratchpad

1. **gym-saas-schema.sql** - Schema DB completo
2. **gym-saas-structure.md** - Estructura de directorios
3. **package.json** - Dependencias
4. **.env.example** - Variables de entorno
5. **tsconfig.json** - Config TypeScript
6. **next.config.js** - Config Next.js
7. **tailwind.config.js** - Config Tailwind
8. **postcss.config.js** - Config PostCSS
9. **lib-supabase.ts** - Cliente Supabase
10. **lib-auth.ts** - Autenticación multi-tenant
11. **lib-hooks.ts** - React hooks
12. **types-index.ts** - TypeScript types
13. **SETUP.md** - Pasos para setup local
14. **README-GYMSAAS.md** - Este archivo

---

## 🚀 Próximos pasos (Fase 1a)

Después de que el dev server funcione, crearemos:

### Layout & Navigation (Fase 1a)
```
app/(app)/layout.tsx          ← Layout con Sidebar + Header
components/layout/Sidebar.tsx  ← Navegación colapsable
components/layout/Header.tsx   ← Logo, avatar, tema
```

### Dashboard (Fase 1b)
```
app/(app)/dashboard/page.tsx
components/dashboard/KpiCard.tsx
components/dashboard/DatePicker.tsx
```

### Módulo Socios (Fase 1c)
```
app/(app)/socios/page.tsx                  ← Listado
app/(app)/socios/[id]/page.tsx             ← Ficha con tabs
app/(app)/socios/nuevo/page.tsx            ← Crear nuevo
components/socios/SociosList.tsx
components/socios/SocioDetail/             ← Tabs
```

---

## 💡 Notas importantes

- **Subdominio multi-tenant:** En desarrollo usarás `club-ong.localhost?tenant=club-ong-uuid`, en prod será `club-ong.tudominio.com`
- **RLS:** Todos los datos están aislados por `tenant_id` en la DB (nivel de BD, no solo app)
- **Autenticación:** Usa Supabase Auth (email/password por ahora, OAuth luego)
- **Realtime:** Socket.io o Supabase Realtime para contador de check-ins en vivo
- **Health Score:** Se recalcula bajo demanda con pesos configurables (suma 100%)

---

## 📞 Support

Si hay errores o dudas:
1. Revisa `SETUP.md` (troubleshooting)
2. Verifica que `.env.local` tenga todas las credenciales
3. Abre DevTools (F12) y mira el console
4. Pregunta 🤔

---

**Fecha:** 2026-07-28
**Versión:** 0.1.0 (MVP - Fase 1)
**Stack:** Next.js 14 + Supabase + Tailwind
