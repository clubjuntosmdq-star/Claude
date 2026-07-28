# 📁 Estructura del Proyecto: Gym SaaS

```
gym-saas/
├── .env.local                 # Variables de Supabase (NUNCA commitear)
├── .env.example               # Template para .env.local
├── .gitignore
├── package.json
├── tsconfig.json
├── next.config.js
├── tailwind.config.js
├── postcss.config.js
│
├── docs/
│   ├── SCHEMA.md              # Documentación del schema
│   ├── SETUP.md               # Pasos para setup local
│   └── API.md                 # Documentación de endpoints
│
├── public/
│   ├── logo.svg
│   └── favicon.ico
│
├── lib/
│   ├── supabase.ts            # Cliente Supabase configurado
│   ├── auth.ts                # Funciones de autenticación
│   ├── api-client.ts          # Cliente HTTP reutilizable
│   ├── hooks.ts               # React hooks custom (useAuth, useTenant)
│   ├── utils.ts               # Funciones auxiliares
│   └── constants.ts           # Constantes (rutas, roles, etc)
│
├── app/                       # Next.js App Router
│   ├── layout.tsx             # Layout raíz (providers, tema)
│   ├── page.tsx               # Página landing (si no autenticado)
│   │
│   ├── (auth)/                # Grupo: páginas sin autenticación
│   │   ├── login/
│   │   │   └── page.tsx
│   │   └── register/
│   │       └── page.tsx
│   │
│   ├── (app)/                 # Grupo: páginas autenticadas
│   │   ├── layout.tsx         # Layout con sidebar + header
│   │   ├── dashboard/
│   │   │   ├── page.tsx       # Dashboard principal
│   │   │   └── loading.tsx    # Skeleton del dashboard
│   │   │
│   │   ├── socios/
│   │   │   ├── page.tsx       # Listado socios
│   │   │   ├── [id]/
│   │   │   │   └── page.tsx   # Ficha del socio (tabs)
│   │   │   └── nuevo/
│   │   │       └── page.tsx   # Formulario nuevo socio
│   │   │
│   │   ├── settings/
│   │   │   ├── page.tsx       # Settings principal
│   │   │   ├── general/
│   │   │   │   └── page.tsx   # Datos del club
│   │   │   ├── health-score/
│   │   │   │   └── page.tsx   # Configurar health score
│   │   │   └── equipo/
│   │   │       └── page.tsx   # Gestión de usuarios staff
│   │   │
│   │   └── api/               # Route handlers (API interna)
│   │       ├── auth/
│   │       │   ├── login/route.ts
│   │       │   └── logout/route.ts
│   │       ├── socios/
│   │       │   ├── route.ts           # GET (listado), POST (crear)
│   │       │   └── [id]/route.ts      # GET, PATCH, DELETE
│   │       ├── health-score/
│   │       │   ├── route.ts           # GET config, POST actualizar pesos
│   │       │   └── recalcular/route.ts # POST calcular para un socio
│   │       ├── membresias/
│   │       │   └── route.ts
│   │       └── stats/
│   │           └── route.ts           # GET KPIs dashboard
│   │
│   └── error.tsx              # Error boundary
│
├── components/
│   ├── layout/
│   │   ├── Sidebar.tsx        # Sidebar colapsable con acordeones
│   │   ├── Header.tsx         # Header con avatar, notificaciones, tema
│   │   ├── Navbar.tsx         # Nav dentro de páginas
│   │   └── SidebarNav.tsx     # Componente de navegación
│   │
│   ├── dashboard/
│   │   ├── KpiCard.tsx        # Tarjeta de métrica
│   │   ├── StatsDashboard.tsx # Grid de KPIs
│   │   ├── DatePicker.tsx     # Selector de fecha diaria
│   │   └── AccessButton.tsx   # Botón "Escanear QR" destacado
│   │
│   ├── socios/
│   │   ├── SociosList.tsx     # Tabla de socios con filtros
│   │   ├── SocioFilters.tsx   # Buscador + filtros
│   │   ├── SocioCard.tsx      # Card individual (preview)
│   │   └── SocioDetail/
│   │       ├── SocioDetailPage.tsx
│   │       ├── InfoTab.tsx    # Tab: Información
│   │       ├── HealthScoreTab.tsx
│   │       ├── MembresiaTab.tsx
│   │       ├── AsistenciaTab.tsx
│   │       ├── AccesosTab.tsx
│   │       └── NotasTab.tsx
│   │
│   ├── forms/
│   │   ├── SocioForm.tsx      # Formulario crear/editar socio
│   │   ├── HealthScoreForm.tsx # Sliders de pesos
│   │   └── LoginForm.tsx
│   │
│   ├── common/
│   │   ├── Button.tsx         # Button personalizado
│   │   ├── Badge.tsx          # Badge de estado
│   │   ├── Modal.tsx          # Modal genérico
│   │   ├── Spinner.tsx        # Loading spinner
│   │   └── ErrorBoundary.tsx
│   │
│   └── ui/                    # shadcn/ui (auto-generado)
│       ├── button.tsx
│       ├── input.tsx
│       ├── select.tsx
│       ├── table.tsx
│       ├── tabs.tsx
│       └── ...
│
├── hooks/
│   ├── useAuth.ts             # Hook: auth del usuario
│   ├── useTenant.ts           # Hook: tenant actual
│   ├── useSocios.ts           # Hook: CRUD socios
│   ├── useHealthScore.ts      # Hook: calcular health score
│   └── useFetch.ts            # Hook: fetch genérico
│
├── types/
│   └── index.ts               # TypeScript types (Socio, Tenant, etc)
│
├── styles/
│   ├── globals.css            # Tailwind + variables CSS
│   └── theme.css              # Variables de tema oscuro/claro
│
└── __tests__/                 # Tests (Jest + React Testing Library)
    ├── hooks/
    ├── components/
    └── api/
```

---

## 🔑 Archivos clave a crear primero:

1. **lib/supabase.ts** → Cliente Supabase
2. **lib/auth.ts** → Lógica de autenticación multi-tenant
3. **.env.local** → Variables de entorno
4. **app/layout.tsx** → Layout raíz con providers
5. **app/(app)/layout.tsx** → Layout autenticado (sidebar + header)
6. **app/(app)/dashboard/page.tsx** → Dashboard
7. **components/layout/Sidebar.tsx** → Navegación
8. **app/(app)/socios/page.tsx** → Listado socios
