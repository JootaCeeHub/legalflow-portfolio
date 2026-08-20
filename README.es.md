# LegalFlow Asistencia Legal

LegalFlow es una plataforma web de servicios jurídicos digitales que integra gestión documental, flujos de asesoría legal, firma electrónica, pagos y módulos de interacción con clientes en un solo producto.

## Overview

LegalFlow centraliza recorridos jurídicos frecuentes (para particulares y empresas) dentro de una aplicación frontend moderna. El proyecto ofrece:

- Un sitio público de presentación e información.
- Una experiencia de panel autenticado.
- Flujos orientados a documentos legales (organización, carga, filtrado, acciones).
- Un módulo de asistente legal con historial de consultas y plantillas.
- Flujos de firma digital para subir y firmar archivos.
- UX de pagos y facturación con abstracciones orientadas a Stripe.
- Monitoreo del sistema, notificaciones, ayuda, blog y canales de contacto.

Por su implementación actual, el repositorio se clasifica mejor como una **aplicación web (SPA)** en estado **MVP / desarrollo activo**: hay múltiples módulos funcionales conectados, pero también integraciones simuladas o pendientes de configuración productiva.

## Features

- **SPA multipágina con secciones jurídicas** mediante React Router.
- **Contexto de autenticación y manejo de sesión**, con hooks modulares y fallback mock.
- **Control de acceso basado en roles (RBAC)** con permisos granulares (documentos, pagos, consultas, administración, analítica, asistente legal).
- **UI de gestión documental** con vista lista/cuadrícula, búsqueda, filtros, ordenamiento, carpetas y acciones.
- **Módulo Asistente Legal**:
  - captura de consultas,
  - historial,
  - exploración de plantillas,
  - capacidades avanzadas protegidas por permisos.
- **Flujos de firma digital**:
  - carga de archivos,
  - signature pad,
  - abstracciones de creación/verificación de firma,
  - historial de firmas.
- **Pantallas de pagos y facturación** con tarjetas de resumen, tabla de facturas y hooks/servicios de procesamiento.
- **Base de observabilidad**:
  - seguimiento de eventos,
  - métricas de rendimiento,
  - auditoría,
  - monitoreo global de errores y promesas no controladas.
- **Capacidades PWA**:
  - registro de service worker,
  - estrategia de caché,
  - manifest,
  - placeholders para sincronización offline.
- **Sistema de UI basado en shadcn/Radix** con Tailwind CSS y componentes reutilizables.

## Tech Stack

### Core
- **TypeScript**
- **React 18**
- **Vite 5**

### Frontend & UI
- **React Router DOM**
- **Tailwind CSS**
- **shadcn/ui + Radix UI primitives**
- **Framer Motion**
- **Lucide React**
- **Recharts**

### Datos, Auth e Integraciones
- **Supabase JS client** (ruta de integración para auth/datos/storage)
- **TanStack React Query** (caché de consultas y estrategia de estado de peticiones)

### Formularios y Validación
- **React Hook Form**
- **Zod**
- **@hookform/resolvers**

### Pagos / Mapas / Otros
- **Capa de servicios orientada a Stripe** (en el estado actual incluye flujos simulados + compuertas por configuración)
- **Mapbox GL**
- **react-dropzone**

### Tooling
- **ESLint 9**
- **Configuración TypeScript**
- **PostCSS + Autoprefixer**

## Architecture

El repositorio sigue una arquitectura frontend modular con separación por responsabilidades:

- `src/pages`: páginas de ruta y recorridos principales.
- `src/components`: componentes reutilizables de UI y dominio (documentos, pagos, asistente legal, notificaciones, etc.).
- `src/hooks`: hooks de negocio y de interacción (auth, RBAC, archivos, filtros, asincronía).
- `src/services`: capa de servicios para asistente legal, firma digital, analítica, reportes, monitoreo, RBAC e integraciones externas.
- `src/config`: configuración de entorno e integraciones.
- `src/contexts`: proveedores globales (theme, i18n, estado global).
- `src/types` y `src/utils`: contratos compartidos y utilidades.

En ejecución, `App.tsx` compone proveedores (query client, auth, RBAC, app context), define rutas y monta módulos funcionales. `main.tsx` inicializa providers globales, service worker y ganchos de monitoreo global.

## Installation

### Requisitos
- Node.js 18+ (recomendado)
- npm 9+

### Pasos
```bash
# 1) Clonar el repositorio
git clone <url-del-repositorio>

# 2) Entrar al proyecto
cd LegalFlow_Asistencia_legal

# 3) Instalar dependencias
npm install

# 4) Levantar entorno de desarrollo
npm run dev
```

La aplicación corre por defecto en `http://localhost:8080`.

## Usage

### Modo desarrollo
- Ejecuta `npm run dev`.
- Abre `http://localhost:8080`.
- Recorre páginas públicas y módulos protegidos.

### Build de producción
```bash
npm run build
npm run preview
```

### Configuración de entorno
Define variables Vite según tus integraciones:

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`
- `VITE_SUPABASE_SERVICE_ROLE_KEY` (opcional según arquitectura)
- `VITE_STRIPE_PUBLISHABLE_KEY`
- `VITE_STRIPE_SECRET_KEY` (si aplica en tu modelo de despliegue)
- `VITE_STRIPE_WEBHOOK_SECRET`

Si Supabase/Stripe no están configurados, el proyecto activa comportamientos fallback/mock para ciertos flujos.

## Project Structure

```text
.
├── public/                  # Assets estáticos, manifest, service worker
├── src/
│   ├── components/          # Componentes de UI y dominio
│   ├── pages/               # Páginas de rutas
│   ├── hooks/               # Hooks personalizados (auth, RBAC, documentos, pagos...)
│   ├── services/            # Servicios de dominio e integraciones
│   ├── contexts/            # Proveedores React context
│   ├── config/              # Configuración de entorno/plataforma
│   ├── types/               # Tipos TypeScript compartidos
│   ├── utils/               # Utilidades y validaciones
│   ├── App.tsx              # Mapa de rutas + composición de providers
│   └── main.tsx             # Punto de entrada
├── package.json             # Scripts y dependencias
├── tailwind.config.ts       # Configuración Tailwind
├── vite.config.ts           # Configuración Vite
└── tsconfig*.json           # Configuraciones TypeScript
```

## Development

### Scripts
- `npm run dev` — servidor local.
- `npm run build` — build de producción.
- `npm run build:dev` — build en modo desarrollo.
- `npm run preview` — preview local del build.
- `npm run lint` — análisis con ESLint.

### Flujo recomendado
1. Crear rama de feature.
2. Implementar cambios en módulos de dominio (`pages`, `components`, `hooks`, `services`).
3. Ejecutar lint/build local.
4. Validar integraciones dependientes de entorno.
5. Abrir PR con notas funcionales y evidencia de pruebas.

## Roadmap

Posibles pasos de evolución para LegalFlow:

1. **Integración backend productiva** para auth, orquestación del asistente legal y ciclo de almacenamiento documental.
2. **Integración Stripe end-to-end** con creación de sesiones en backend, webhooks y sincronización robusta de facturación.
3. **Memoria persistente del asistente legal** y enriquecimiento con fuentes legales verificadas.
4. **Colaboración documental avanzada** (versionado, espacios compartidos, comentarios, aprobaciones).
5. **Madurez de observabilidad** (telemetría real, alertas, dashboards, SLOs).
6. **Expansión de pruebas** (unitarias/integración/e2e + quality gates en CI).
7. **Madurez i18n** para UX y contenidos jurídicos completamente localizados.

## License
Esto es personal y privado creado y desarrollado por JootaCee.

## Author
Esto es personal y privado creado y desarrollado por JootaCee.
