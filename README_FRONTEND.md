# CiviRisk AI - Frontend

## Stack

- Next.js
- TypeScript
- Tailwind CSS
- Supabase Client
- React Icons
- pnpm

## Instalación

```bash
pnpm install
```

## Ejecutar localmente

```bash
pnpm dev
```

Abrir:

```txt
http://localhost:3000
```

## Variables de entorno

Crear archivo:

```txt
.env.local
```

Con:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

## Rutas principales

```txt
/
 /login
 /register
 /dashboard
 /reports
 /map
 /prediction
 /alerts
 /settings
```

## Estado actual

El frontend usa datos simulados.

Los servicios preparados están en:

```txt
src/services/
```

Los mocks están en:

```txt
src/data/
```

Cuando Supabase esté listo, se reemplaza la lógica interna de los servicios sin rehacer las pantallas.