# 🚀 Setup: Gym SaaS - Fase 1

## Paso 1: Crear proyecto en Supabase

1. Ve a https://supabase.com y crea una cuenta (gratis)
2. Crea un nuevo **Proyecto** (elige región cercana: `South America / São Paulo`)
3. Nombre: `gym-saas-dev` o similar
4. **Copia las credenciales:**
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **Anon Public Key** → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - **Service Role Secret** → `SUPABASE_SERVICE_ROLE_KEY` (guárdalo bien, nunca lo expongas)

---

## Paso 2: Ejecutar el schema SQL en Supabase

1. En **Supabase Dashboard** → **SQL Editor**
2. Crea una nueva query (botón **New Query**)
3. Copia todo el contenido de `gym-saas-schema.sql`
4. Pega en el editor de SQL
5. Ejecuta (**Run** botón rojo)

Espera a que se cree todo. Si ves errores sobre "ya existe", ignóralos (son creaciones idempotentes).

---

## Paso 3: Crear el proyecto Next.js local

```bash
# En tu terminal (PowerShell o CMD)
cd C:\Users\nicco\projects

# Crear el proyecto con pnpm o npm
npx create-next-app@latest gym-saas --typescript --tailwind --eslint

# Entrar al directorio
cd gym-saas
```

**Durante `create-next-app`, responde:**
- TypeScript: **Yes**
- ESLint: **Yes**
- Tailwind: **Yes**
- `src/` directory: **No** (usaremos `app/` en raíz)
- App Router: **Yes**
- Turbopack: **No** (optional)
- Customize import alias: **Yes** → `@/*`

---

## Paso 4: Instalar dependencias

```bash
npm install
# O si usas pnpm:
pnpm install
```

Luego instala las librerías adicionales:

```bash
npm install \
  @supabase/supabase-js \
  @supabase/auth-helpers-nextjs \
  zustand \
  date-fns \
  react-hot-toast \
  axios \
  recharts \
  react-hook-form \
  @hookform/resolvers \
  zod
```

---

## Paso 5: Configurar variables de entorno

1. Copia el archivo `.env.example` que te generé → `.env.local`
2. Llena los valores:

```bash
# .env.local
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGc...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGc... (el secret role)

NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-random-secret-generate-with-openssl-rand-base64-32
```

Para generar `NEXTAUTH_SECRET`:
```bash
openssl rand -base64 32
# Copia el output al .env.local
```

---

## Paso 6: Copiar los archivos generados

Usa los archivos que creé en el scratchpad:

- `next.config.js` → raíz del proyecto
- `tailwind.config.js` → raíz
- `postcss.config.js` → raíz
- `tsconfig.json` → raíz (reemplaza el existente)
- `lib/supabase.ts` → nueva carpeta `lib/`
- `lib/auth.ts` → `lib/`
- `lib/hooks.ts` → `lib/`
- `types/index.ts` → nueva carpeta `types/`
- `styles/globals.css` → actualizar con Tailwind (ver abajo)

---

## Paso 7: Crear archivo de estilos globales

Crea `styles/globals.css`:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

/* Variables CSS tema oscuro/claro */
:root {
  --color-dark-bg: #0a0e27;
  --color-dark-bg-secondary: #141829;
  --color-dark-border: #1f2340;
  --color-dark-text: #e4e6eb;
  --color-primary: #3b82f6;
  --color-success: #10b981;
  --color-warning: #f97316;
  --color-danger: #ef4444;
}

body {
  @apply bg-dark-bg text-dark-text;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell;
}

/* Card styling */
.card {
  @apply bg-dark-bg-secondary border border-dark-border rounded-card p-6 shadow-card;
}

.card:hover {
  @apply shadow-card-hover;
}

/* Badge de estado */
.badge {
  @apply inline-flex items-center px-3 py-1 rounded-full text-sm font-medium;
}

.badge-success {
  @apply bg-success bg-opacity-10 text-success;
}

.badge-danger {
  @apply bg-danger bg-opacity-10 text-danger;
}

.badge-warning {
  @apply bg-warning bg-opacity-10 text-warning;
}

.badge-info {
  @apply bg-info bg-opacity-10 text-info;
}
```

---

## Paso 8: Verificar el setup

```bash
npm run dev
```

Abre http://localhost:3000

Deberías ver la página de Next.js por defecto. Si no hay errores en la consola, está bien.

---

## Troubleshooting

**Error: `Cannot find module '@supabase/supabase-js'`**
→ Ejecuta `npm install @supabase/supabase-js`

**Error: `RLS policy missing`**
→ Supabase auth requiere que habilites "Enable Row Level Security" en las tablas (ya está en el schema)

**Error: `Anon key is missing`**
→ Verifica que `.env.local` tenga `NEXT_PUBLIC_SUPABASE_ANON_KEY` (no `ANON_KEY` solo)

---

## Próximo paso

Una vez que el dev server corra sin errores:

✅ Fase 1a: Crear componentes de Layout (Sidebar, Header)
✅ Fase 1b: Dashboard con KPIs
✅ Fase 1c: Módulo Socios (CRUD)

¿Confirmamos que ejecutaste el setup? 🚀
