# CiviRisk AI - Frontend Integration Guide

## 1. Objetivo del frontend

Este frontend fue construido con:

- Next.js
- TypeScript
- Tailwind CSS
- Supabase Client
- React Icons
- pnpm

El objetivo es dejar preparada la arquitectura visual y funcional base para integrar posteriormente:

- Supabase Auth
- Tablas de reportes ciudadanos
- Alertas
- Mapa interactivo
- Dashboard
- Módulo de predicción de riesgo

---

## 2. Rutas disponibles

| Ruta | Descripción |
|---|---|
| `/` | Landing principal |
| `/login` | Pantalla de inicio de sesión |
| `/register` | Pantalla de registro |
| `/dashboard` | Vista general con KPIs simulados |
| `/reports` | Registro y listado de reportes ciudadanos |
| `/map` | Placeholder para mapa interactivo |
| `/prediction` | Formulario visual para predicción de riesgo |
| `/alerts` | Vista de alertas recientes |
| `/settings` | Configuración general |

---

## 3. Variables de entorno requeridas

Archivo:

```env
.env.local

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

Estas variables serán entregadas por el responsable de Supabase.

---

## 4. Estructura frontend relevante

```txt
src/
  app/
    login/
    register/
    dashboard/
    reports/
    map/
    prediction/
    alerts/
    settings/

  components/
    layout/
      AppShell.tsx
      Header.tsx
      Sidebar.tsx
    ui/
      Button.tsx
      Input.tsx
      Badge.tsx
    cards/
      KpiCard.tsx

  data/
    mockReports.ts
    mockAlerts.ts

  services/
    reports.service.ts
    alerts.service.ts

  lib/
    supabase/
      client.ts
      auth.ts

  types/
    report.ts
    alert.ts
    navigation.ts
```

---

## 5. Servicios preparados

Actualmente el frontend usa datos simulados desde:

```txt
src/data/mockReports.ts
src/data/mockAlerts.ts
```

Y los consume desde:

```txt
src/services/reports.service.ts
src/services/alerts.service.ts
```

Cuando Supabase esté listo, se deben modificar principalmente estos archivos:

```txt
src/services/reports.service.ts
src/services/alerts.service.ts
src/lib/supabase/auth.ts
```

---

## 6. Contrato mínimo esperado para tabla reports

Tabla sugerida:

```txt
reports
```

Campos mínimos esperados:

| Campo | Tipo sugerido | Uso |
|---|---|---|
| id | uuid | Identificador único |
| code | text | Código visible, ejemplo REP-001 |
| type | text | Tipo de incidente |
| location | text | Dirección o referencia |
| severity | text | Baja, Media, Alta |
| status | text | Pendiente, Verificado, En revisión |
| description | text | Descripción del incidente |
| latitude | numeric | Latitud para mapa |
| longitude | numeric | Longitud para mapa |
| created_at | timestamp | Fecha de creación |
| created_by | uuid | Usuario que creó el reporte |

Valores esperados:

```txt
type:
- Robo
- Accidente
- Zona oscura
- Emergencia

severity:
- Baja
- Media
- Alta

status:
- Pendiente
- Verificado
- En revisión
```

---

## 7. Contrato mínimo esperado para tabla alerts

Tabla sugerida:

```txt
alerts
```

Campos mínimos esperados:

| Campo | Tipo sugerido | Uso |
|---|---|---|
| id | uuid | Identificador único |
| title | text | Título de alerta |
| location | text | Ubicación asociada |
| level | text | Baja, Media, Alta |
| created_at | timestamp | Fecha de creación |
| report_id | uuid nullable | Relación opcional con reporte |

---

## 8. Contrato mínimo para usuarios

Si se usará Supabase Auth, el frontend espera:

```txt
email
password
full_name
role
```

Roles sugeridos:

```txt
admin
operator
citizen
```

Tabla sugerida:

```txt
profiles
```

Campos:

| Campo | Tipo sugerido |
|---|---|
| id | uuid |
| full_name | text |
| email | text |
| role | text |
| created_at | timestamp |

---

## 9. Pendientes de integración

- Reemplazar mocks por consultas Supabase.
- Conectar login real con Supabase Auth.
- Conectar registro real.
- Proteger rutas internas.
- Conectar botón cerrar sesión real.
- Conectar formulario de reportes a Supabase.
- Conectar mapa real.
- Conectar dashboard real.
- Conectar predicción real.