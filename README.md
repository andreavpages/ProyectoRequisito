# SmartIuris — Ecosistema LegalTech

Landing de **SmartIuris** (Ponslink Software) reescrita sobre una arquitectura
con frontend y backend separados.

> Estado actual: la **landing** es lo único que se está trabajando.
>
> El flujo es `landing → login → interfaz`, con tres vistas separadas:
>
> | Ruta | Vista | Usuario |
> | --- | --- | --- |
> | `/` | Landing pública institucional «Quiénes somos / Qué ofrecemos» (indexable) | No |
> | `/login` | Acceso (formulario de demostración, sin validaciones) | — |
> | `/inicio` | Interfaz posterior al login (la que ya existía) | Sí |
>
> El botón **Ingresar** de la landing lleva a `/login`; al enviar el formulario
> se entra en `/inicio`. La autenticación real todavía no existe: `/inicio` es
> accesible de forma directa y usa datos de demostración. Es lo siguiente a
> resolver.


---

## 1. Arquitectura

```
┌─────────────────────────┐        HTTP/JSON        ┌──────────────────────────┐
│  apps/web               │  ───────────────────▶   │  apps/api                │
│  Next.js 16 · App Router│  GET /api/landing       │  Express 5 · TypeScript  │
│  React 19 · Tailwind 3  │  ◀───────────────────   │  helmet · cors           │
└───────────┬─────────────┘                         └────────────┬─────────────┘
            │                                                    │
            │ importa tipos y contenido de respaldo               │ importa contenido
            ▼                                                    ▼
        ┌──────────────────────────────────────────────────────────────┐
        │  packages/shared                                             │
        │  Tipos del contrato (types.ts) + contenido (landing-content) │
        └──────────────────────────────────────────────────────────────┘
```

### Por qué está montado así

| Decisión | Motivo |
| --- | --- |
| **Monorepo con npm workspaces** | Front, back y contrato versionados juntos, un solo `npm install`, sin publicar paquetes. |
| **`packages/shared` como contrato** | Si cambia la forma de la landing, el tipo cambia una vez y front y back fallan juntos en compilación. Evita que la API y la web se desincronicen. |
| **Contenido en `shared`** | La API lo sirve por HTTP (fuente normal en producción) y la web lo usa como **respaldo** si la API no responde. El texto no se duplica. |
| **La web consume la API** | El landing ya no tiene datos incrustados: el contenido llega del backend, que es quien manda. |
| **Nunca se rompe la landing** | Si la API está caída o lenta (timeout de 3 s), la página se pinta igual con el contenido de respaldo y deja un aviso en los logs. |
| **`app` separado de `server` en la API** | `createApp()` se puede probar con `supertest` sin abrir un puerto. |
| **Dos vistas, dos contratos** | `LandingContent` (público, sin usuario) y `AppContent` (con sesión) son tipos distintos: la landing no puede mostrar datos de usuario ni por error. |

### Flujo de datos de la landing

1. Next renderiza `/` en el servidor.
2. Pide `GET /api/landing` a Express (timeout de 3 s).
3. Con la respuesta, pinta los componentes.
4. El resultado queda en caché (ISR) y se regenera cada 60 s.
5. Si la API falla → contenido local de `packages/shared` + `console.warn`.
   En desarrollo verás un indicador abajo a la derecha con el origen de los datos.

---

## 2. Estructura

```
.
├── apps/
│   ├── api/                        # Backend
│   │   ├── src/
│   │   │   ├── app.ts              # composición de Express (sin escuchar)
│   │   │   ├── server.ts           # arranque, puerto, apagado ordenado
│   │   │   ├── config.ts           # lectura y validación de variables de entorno
│   │   │   ├── routes/
│   │   │   │   ├── index.ts        # índice de la API + montaje de rutas
│   │   │   │   ├── meta.ts         # metadatos comunes (totalItems, versión)
│   │   │   │   ├── health.ts       # GET /api/health
│   │   │   │   ├── landing.ts      # GET /api/landing
│   │   │   │   └── app.ts          # GET /api/app
│   │   │   └── middleware/
│   │   │       ├── request-logger.ts
│   │   │       └── error-handler.ts # 404 y 500 en JSON uniforme
│   │   └── .env.example
│   │
│   └── web/                        # Frontend
│       ├── app/
│       │   ├── layout.tsx          # fuentes, metadatos, estilos globales
│       │   ├── page.tsx            # /        landing pública
│       │   ├── login/
│       │   │   ├── page.tsx        # /login   acceso
│       │   │   └── actions.ts      # server action → /inicio
│       │   ├── inicio/page.tsx     # /inicio  interfaz tras el login
│       │   ├── icon.svg            # favicon con el logo de Ponslink
│       │   └── globals.css
│       ├── components/
│       │   ├── auth/               # LoginForm
│       │   ├── landing/            # HeroSection, AboutSection,
│       │   │                       # OfferingsSection, FinalCtaSection
│       │   │                       # (y PillarGrid/PillarCard para /inicio)
│       │   ├── layout/             # PublicHeader, AppHeader, PrimaryNav,
│       │   │                       # SiteFooter, PageShell
│       │   └── ui/                 # Icon, DataSourceNotice
│       ├── lib/
│       │   ├── api.ts              # fetch a la API + respaldo
│       │   └── cn.ts
│       ├── public/images/          # ponslink-logo.svg, legaltech.svg,
│       │                           # pilar-herramienta.png
│       ├── tailwind.config.ts      # tokens de diseño del sistema
│       └── next.config.ts
│
├── packages/
│   └── shared/                     # Contrato front ⇄ back
│       └── src/
│           ├── types.ts            # LandingContent, AppContent, respuestas…
│           ├── landing-content.ts  # contenido editorial de ambas vistas
│           └── index.ts
│
├── scripts/                        # check-ports / free-ports (DX)
├── code.html                       # diseño original (referencia, no se sirve)
└── package.json                    # workspaces + scripts raíz
```

---

## 3. Puesta en marcha

Requisitos: **Node ≥ 20.11** (probado con Node 24) y npm.

```bash
npm install

# opcional: copiar variables de entorno
# (hay valores por defecto, así que no es obligatorio para desarrollo local)
copy apps\api\.env.example apps\api\.env
copy apps\web\.env.local.example apps\web\.env.local

npm run dev
```

- Landing: <http://localhost:3000>
- API: <http://localhost:4000/api>

### Scripts

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Levanta API (4000) y web (3000) a la vez. |
| `npm run dev:api` / `npm run dev:web` | Levanta solo uno. |
| `npm run ports:free` | Cierra procesos Node huérfanos que ocupen el 3000/4000. |
| `npm run build` | Build de todos los paquetes. |
| `npm start` | Arranca ambos en modo producción (build previo). |
| `npm run typecheck` | `tsc --noEmit` en shared, api y web. |

### Problemas frecuentes

**`EADDRINUSE` / «hay puertos ocupados»**
Significa que ya hay otro proceso escuchando en ese puerto: normalmente otra
terminal con `npm run dev`, o un proceso huérfano de una ejecución anterior
(en Windows es habitual que `tsx` sobreviva al cortar con `Ctrl+C`).

`npm run dev` hace una comprobación previa (`scripts/check-ports.mjs`) y te dice
qué puerto está ocupado. Para liberarlo:

```bash
npm run ports:free
```

Ese comando solo cierra procesos **Node**; si el puerto lo ocupa otra cosa, lo
avisa y no lo toca.

Para hacerlo a mano:

```powershell
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

Si necesitas saltarte la comprobación: `SKIP_PORT_CHECK=1`.

**Aviso `[landing] API no disponible` en la terminal**
No es un fallo: la web se está pintando con el contenido de respaldo porque la
API aún no estaba lista (o está caída). Si persiste, revisa que
<http://localhost:4000/api/health> responda.

---

## 4. API

| Método | Ruta | Descripción |
| --- | --- | --- |
| `GET` | `/api` | Índice con la versión y los endpoints disponibles. |
| `GET` | `/api/health` | Estado del servicio, uptime y versión. |
| `GET` | `/api/landing` | Contenido de la landing institucional (sin usuario). |
| `GET` | `/api/app` | Contenido de la interfaz tras el login (con usuario). |

Ambas respuestas de contenido comparten la misma envoltura:

```json
{
  "data": { "...": "LandingContent o AppContent" },
  "meta": { "generatedAt": "…", "totalItems": 3, "contentVersion": "…" }
}
```

`meta.totalItems` cuenta los elementos de la vista (ofertas en la landing,
pilares en la app), así el mismo tipo de metadatos sirve para ambos contratos.

Todas las respuestas de error usan el mismo formato:

```json
{ "error": { "code": "NOT_FOUND", "message": "Ruta no encontrada: GET /api/x" } }
```

### Variables de entorno

**`apps/api`**

| Variable | Por defecto | Uso |
| --- | --- | --- |
| `PORT` | `4000` | Puerto del servidor. |
| `NODE_ENV` | `development` | Activa logs y mensajes de error detallados. |
| `CORS_ORIGIN` | `http://localhost:3000` | Orígenes permitidos (separados por coma). |

**`apps/web`**

| Variable | Por defecto | Uso |
| --- | --- | --- |
| `API_URL` | `http://localhost:4000` | URL interna de la API para el render del servidor. |

---

## 5. Qué mejoré respecto a `code.html`

`code.html` se conserva en la raíz como referencia del diseño original. La nueva
landing conserva su estructura y su identidad visual (azul marino, crema, vino,
tipografía, tarjetas de principios y tres bloques de oferta) con estos cambios:

- **Landing pública de verdad**: `/` no muestra saludo, avatar, campana ni
  "Mi Expediente"; solo marca, menú público y el botón de acceso. La interfaz
  con usuario se conservó íntegra en `/inicio`.
- **Flujo completo navegable**: `/` → `/login` → `/inicio` → *Salir* → `/`.
- **Login sin validaciones**: el formulario solo avanza el flujo (server action,
  funciona incluso sin JavaScript). Las credenciales se validarán cuando exista
  autenticación real.
- **SEO por vista**: `/` es indexable con título propio; `/login` e `/inicio`
  llevan `noindex`.
- **Arquitectura real**: pasa de un archivo HTML con Tailwind por CDN a
  Next.js + componentes + API separada (`apps/api`).
- **Sin CDN de Tailwind en producción**: el CSS se genera en el build.
- **Contenido desacoplado del diseño**: textos, ofertas y principios viven en
  `packages/shared/src/landing-content.ts`; editar copy ya no implica tocar JSX.
- **Dos contratos**: `LandingContent` (público) y `AppContent` (con usuario)
  son tipos distintos, así la landing no puede filtrar datos de sesión.
- **Un solo componente por bloque**: `HeroSection`, `AboutSection`,
  `OfferingsSection` y `FinalCtaSection` sustituyen el HTML duplicado.
- **Accesibilidad**: `aria-labelledby` por sección, `focus-visible`, iconos
  decorativos con `aria-hidden`, navegación por anclas.
- **Logo de Ponslink**: el símbolo del puente (arco con dos anillos sobre la
  línea base) está en `apps/web/public/images/ponslink-logo.svg` y se usa en
  las cabeceras de la landing, el login y `/inicio`, además del favicon.
- **Responsive**: grid de 12 columnas que colapsa a una sola columna en móvil,
  sin anchos fijos ni scroll horizontal.
- **Rendimiento**: tipografía con `next/font` (Lato autohospedada) e imágenes
  locales servidas por `next/image`. Sin peticiones a hosts externos.
- **Mantenibilidad**: tokens de diseño centralizados en `tailwind.config.ts` y
  un único `Icon` que permite cambiar de librería de iconos en un archivo.

### Nombres

- **SmartIuris** es el ecosistema (Ponslink Software).
- **IAJURISS** es la herramienta especializada del ecosistema. Así se llama la
  oferta #2 de la landing («IAJURISS — Analítica e Investigación Jurídica»),
  el pilar 2 de `/inicio` y su botón *Abrir IAJURISS*.
- **Logseq** es la IA generalista y el repositorio local de expedientes
  (oferta #3 de la landing).

### Detalles pendientes conscientes

- La imagen de «Quiénes somos» es una ilustración SVG de marca
  (`apps/web/public/images/legaltech.svg`). Cuando tengas una fotografía real,
  guárdala en `apps/web/public/images/` y cambia solo `about.image.src` en
  `packages/shared/src/landing-content.ts`.
- Los CTA y los enlaces del menú apuntan a anclas: falta definir sus destinos
  definitivos (curso, IAJURISS, repositorio).
- La API sirve contenido estático en memoria; cuando haya persistencia
  (expedientes, notas) se añadirá una capa de datos detrás de las rutas, sin
  tocar el contrato.

---

## 6. Siguientes pasos sugeridos

1. **Autenticación real**: sesión en la API, credenciales validadas y `/inicio`
   protegido (hoy es accesible directamente y con datos de demostración).
2. Definir los destinos reales de los CTA y del menú de navegación.
3. Añadir tests de la API (`supertest` + `vitest`) usando `createApp()`.
4. Añadir linting/formato compartido (ESLint + Prettier) en la raíz.
5. Cuando existan datos reales: base de datos + capa de repositorios en la API.
6. Docker Compose para levantar front + back con un comando.
