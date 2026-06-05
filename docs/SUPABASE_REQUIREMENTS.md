# Requisitos para integración con Supabase

## Credenciales necesarias

- NEXT_PUBLIC_SUPABASE_URL
- NEXT_PUBLIC_SUPABASE_ANON_KEY

## Auth

Confirmar si se usará Supabase Auth.

Datos esperados:

- email
- password
- full_name
- role

## Tabla reports

Campos mínimos:

- id
- code
- type
- location
- severity
- status
- description
- latitude
- longitude
- created_at
- created_by

## Tabla alerts

Campos mínimos:

- id
- title
- location
- level
- created_at
- report_id

## Preguntas pendientes

1. ¿Los usuarios se manejarán con Supabase Auth?
2. ¿Habrá roles: admin, operator, citizen?
3. ¿Los reportes tendrán coordenadas?
4. ¿Las alertas se generarán desde reportes o serán una tabla independiente?
5. ¿El mapa consumirá datos desde Supabase, Firebase o API externa?
6. ¿El modelo ML tendrá endpoint propio?