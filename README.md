# SmartIuris — Portal LegalTech

Portal de entrada de **SmartIuris** (Ponslink Software) para estudiantes del
último año de Derecho en Venezuela (UCV y UCAB). No investiga, no guarda
expedientes y no imparte el curso: **conecta** al estudiante con tres
herramientas reales, en el orden en que las va a usar.

```
Landing pública  →  Hub /inicio  →  1. Investigar  →  2. Capturar y organizar  →  3. Formarme
```

> Estado actual: portal completo y navegable. **No hay login**: los botones
> «Ingresar a SmartIuris» y «Entrar a SmartIuris» llevan directo a `/inicio`.

## Sitio estático para la demo (GitHub Pages)

En la **raíz del repositorio** hay una versión estática e independiente del
portal, pensada para publicarse en GitHub Pages y guiar la demo:

| Archivo | Contenido |
| --- | --- |
| `index.html` | Cuatro secciones con navegación por hash: `#inicio`, `#investigar`, `#asi-funciona`, `#formarme` |
| `css/styles.css` | Identidad visual (azul marino, crema, vino tinto, Lato), responsive y foco visible |
| `js/app.js` | Enlaces centralizados, pestañas por hash, respaldo de capturas y lightbox nativo |
| `img/` | Logo, favicon y las seis capturas de la demo (ver `img/README.md`) |
| `.nojekyll` | Evita que GitHub Pages procese el sitio con Jekyll |

No usa API, `fetch`, `localhost` ni rutas absolutas: todos los recursos son
relativos, así que funciona en `usuario.github.io/nombre-repo/` y al abrir el
archivo con doble clic. Para probarlo en local:

```bash
python -m http.server 5500
```

Luego abre <http://localhost:5500/> (el servidor es solo para la prueba; el
sitio no lo necesita). Para publicar: **Settings → Pages → Deploy from a
branch → `main` / `/ (root)`**.

La URL del curso en Kajabi ya está configurada en `KAJABI_URL` (`js/app.js`).
Pendientes marcados con `TODO`:

- Nombre del grafo de Logseq → `LOGSEQ_GRAPH_URL` en `js/app.js`.
- Capturas de error y recuperación de la tarjeta «Si algo falla» → carpeta
  `img/` (mientras falten se muestra «Captura pendiente»).

## Rutas

| Ruta | Vista | Indexable |
| --- | --- | --- |
| `/` | Landing pública institucional: quiénes somos y qué ofrecemos | Sí |
| `/inicio` | Hub con las tres tarjetas del flujo de valor | No |
| `/investigar` | Paso 1: qué es IAJURISS y acceso directo | No |
| `/capturar-organizar` | Paso 2: instalar el Logseq Web Clipper y capturar (4 pasos con capturas) | No |
| `/formarme` | Paso 3: los 5 módulos del curso y el proyecto final | No |

`/login` ya no existe (responde `404`).

---

## 1. Arquitectura

```
┌─────────────────────────┐        HTTP/JSON        ┌──────────────────────────┐
│  apps/web               │  ───────────────────▶   │  apps/api                │
│  Next.js 16 · App Router│  GET /api/landing       │  Express 5 · TypeScript  │
│  React 19 · Tailwind 3  │  GET /api/app           │  helmet · cors           │
└───────────┬─────────────┘  ◀───────────────────   └────────────┬─────────────┘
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
| **`packages/shared` como contrato** | Si cambia la forma del contenido, el tipo cambia una vez y front y back fallan juntos en compilación. |
| **Contenido en `shared`** | La API lo sirve por HTTP (fuente normal) y la web lo usa como **respaldo** si la API no responde. El texto no se duplica. |
| **La web consume la API** | Ni la landing ni el portal tienen copy incrustado en el JSX. |
| **Nunca se rompe una página** | Si la API está caída o lenta (timeout de 3 s), la página se pinta con el contenido de respaldo y deja un aviso en los logs. |
| **Dos contratos** | `LandingContent` (público) y `AppContent` (portal) son tipos distintos: la landing no puede mostrar contenido del portal ni por error. |
| **Un solo enlace de acción** | `ActionLink` centraliza los botones y la regla de enlaces externos (`target="_blank"` + `rel="noopener noreferrer"`). |

### Flujo de datos

1. Next renderiza la ruta en el servidor.
2. Pide `GET /api/landing` o `GET /api/app` a Express (timeout de 3 s).
3. Con la respuesta, pinta los componentes.
4. El resultado queda en caché (ISR) y se regenera cada 60 s.
5. Si la API falla → contenido local de `packages/shared` + `console.warn`.

---

## 2. Estructura

```
.
├── apps/
│   ├── api/                        # Backend
│   │   ├── src/
│   │   │   ├── app.ts              # composición de Express (sin escuchar)
│   │   │   ├── server.ts           # arranque, puerto, apagado ordenado
│   │   │   ├── config.ts           # variables de entorno
│   │   │   ├── routes/
│   │   │   │   ├── index.ts        # índice + montaje de rutas
│   │   │   │   ├── meta.ts         # metadatos (totalItems, versión)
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
│       │   ├── page.tsx            # /                     landing pública
│       │   ├── inicio/page.tsx     # /inicio               hub
│       │   ├── investigar/page.tsx # /investigar           paso 1
│       │   ├── capturar-organizar/page.tsx  # paso 2
│       │   ├── formarme/page.tsx   # /formarme             paso 3
│       │   ├── icon.svg            # favicon de Ponslink
│       │   └── globals.css
│       ├── components/
│       │   ├── hub/                # HubHero, ToolGrid, ToolCard
│       │   ├── landing/            # HeroSection, AboutSection,
│       │   │                       # OfferingsSection, FinalCtaSection
│       │   ├── layout/             # PublicHeader, AppHeader, PrimaryNav,
│       │   │                       # AppShell, SiteFooter
│       │   └── ui/                 # Icon, ActionLink, EthicsNotice,
│       │                           # ScreenshotPlaceholder
│       ├── lib/
│       │   ├── api.ts              # fetch a la API + respaldo + validadores
│       │   └── cn.ts
│       ├── public/images/          # ponslink-logo.svg, legaltech.svg
│       ├── tailwind.config.ts      # tokens de diseño del sistema
│       └── next.config.ts
│
├── packages/
│   └── shared/                     # Contrato front ⇄ back
│       └── src/
│           ├── types.ts            # LandingContent, AppContent, respuestas…
│           ├── landing-content.ts  # copy, enlaces y TODOs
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

- Web: <http://localhost:3000> (`/` y `/inicio`)
- API: <http://localhost:4000/api>

### Scripts

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Levanta API (4000) y web (3000) a la vez. |
| `npm run dev:fresh` | Libera los puertos y levanta todo (`ports:free` + `dev`). |
| `npm run dev:api` / `npm run dev:web` | Levanta solo uno. |
| `npm run ports:free` | Cierra procesos Node huérfanos que ocupen el 3000/4000. |
| `npm run build` | Build de todos los paquetes. |
| `npm start` | Arranca ambos en modo producción (build previo). |
| `npm run typecheck` | `tsc --noEmit` en shared, api y web. |

### Problemas frecuentes

**`EADDRINUSE` / «hay puertos ocupados»**
Ya hay otro proceso escuchando en ese puerto: normalmente otra terminal con
`npm run dev` (o `dev:api`) que sigue abierta, o un proceso que quedó vivo al
cerrar la ventana.

`npm run dev` hace una comprobación previa (`scripts/check-ports.mjs`) y dice
qué puerto está ocupado, con el **PID y el comando** del proceso, para que sepas
si es tu propia sesión anterior. Para liberarlo y arrancar de una vez:

```bash
npm run dev:fresh
```

O solo liberar, sin arrancar:

```bash
npm run ports:free
```

Ese comando solo cierra procesos **Node**; si el puerto lo ocupa otra cosa, lo
avisa y no lo toca. Si el proceso es de otra terminal que quieres conservar,
ciérrala con `Ctrl+C` en lugar de matarla.

Para hacerlo a mano:

```powershell
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

Si necesitas saltarte la comprobación: `SKIP_PORT_CHECK=1`.

**Aviso `[contenido] API no disponible` en la terminal**
No es un fallo: la web se está pintando con el contenido de respaldo porque la
API aún no estaba lista (o está caída). Si persiste, revisa que
<http://localhost:4000/api/health> responda.

---

## 4. API

| Método | Ruta | Descripción |
| --- | --- | --- |
| `GET` | `/api` | Índice con la versión y los endpoints disponibles. |
| `GET` | `/api/health` | Estado del servicio, uptime y versión. |
| `GET` | `/api/landing` | Contenido de la landing institucional. |
| `GET` | `/api/app` | Contenido del portal y sus tres pasos. |

Ambas respuestas de contenido comparten la misma envoltura:

```json
{
  "data": { "...": "LandingContent o AppContent" },
  "meta": { "generatedAt": "…", "totalItems": 3, "contentVersion": "…" }
}
```

`meta.totalItems` cuenta los elementos de la vista: las 3 ofertas de la landing
o las 3 tarjetas del hub.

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

## 5. Qué cambió respecto a la versión anterior

La identidad visual se mantiene intacta (azul marino, crema y vino tinto, Lato,
tono sobrio). Cambiaron el contenido, la estructura y los enlaces:

- **De login a portal**: se eliminó `/login`, el saludo, el usuario, el avatar,
  la campana, el calendario y «Salir». Los dos botones de la landing llevan
  directo a `/inicio`.
- **Hub de 3 tarjetas** en el orden del flujo de valor: IAJURISS (investigar),
  Logseq (organizar) y Curso Virtual LegalTech (formarse).
- **Navegación por pasos**: `Inicio · 1. Investigar · 2. Capturar y organizar ·
  3. Formarme`, cada uno en su propia ruta. Se eliminaron «Mi Expediente» y
  «Consultas Jurisprudenciales».
- **Contenido honesto**: «Privacidad garantizada» → «Tus notas y expedientes se
  guardan en tu equipo»; «Certificación académica universitaria» → «Certificado
  digital de finalización». Se quitó el estado falso de IAJURISS.
- **Aviso de uso responsable** visible en el hub y en el paso 2: «Usa solo casos
  simulados o anonimizados. No ingreses datos personales de usuarios reales de
  la clínica.»
- **Sin textos de desarrollo**: se eliminó el indicador «datos: API ·
  localhost:4000».
- **Enlaces externos seguros**: todos con `target="_blank"` y
  `rel="noopener noreferrer"`, centralizados en `ActionLink`.
- **Accesibilidad y responsive**: navegación con `aria-current`, foco visible,
  contraste AA, sin scroll horizontal; Lighthouse en 1.0 (Accesibilidad,
  Buenas prácticas y SEO) en las cinco rutas.
- **Contenido desacoplado**: todo el copy vive en
  `packages/shared/src/landing-content.ts`.

### Nombres

- **SmartIuris** es el portal (Ponslink Software).
- **IAJURISS** es el sitio web externo de IA jurídica venezolana (paso 1).
- **Logseq + Logseq Web Clipper** es la app local de notas (paso 2).
- **Curso Virtual LegalTech** es el curso alojado en Kajabi (paso 3).

---

## 6. Datos pendientes (TODOs)

Todos están marcados con `TODO` en el código:

| Dato | Dónde |
| --- | --- |
| **Grafo de Logseq** (enlace con nombre de grafo) | `LOGSEQ_GRAPH_URL` en `packages/shared/src/landing-content.ts` |
| **Capturas del clipper** (4 imágenes) | `ScreenshotPlaceholder` en `apps/web/app/capturar-organizar/page.tsx` |
| **Ficha real de la extensión** (Chrome/Firefox) | Comentario del paso 1 en `landing-content.ts` |
| **Ruta exacta del ajuste de la API HTTP** según versión de Logseq | Comentario del paso 2 en `landing-content.ts` |
| **Fotografía de «Quiénes somos»** | `about.image` en `landing-content.ts` (hoy es un SVG de marca) |

La URL del curso en Kajabi ya está configurada en `KAJABI_COURSE_URL`
(`https://ponslink.mykajabi.com/offers/oxMh5LZ3/checkout`). Para cambiarla basta
con editar esa constante: se actualiza en el hub y en `/formarme` a la vez.

---

## 7. Siguientes pasos sugeridos

1. Sustituir los TODOs de la sección anterior por los datos reales.
2. Reemplazar los marcadores de captura por imágenes (`next/image`).
3. Añadir tests de la API (`supertest` + `vitest`) usando `createApp()`.
4. Añadir linting/formato compartido (ESLint + Prettier) en la raíz.
5. Docker Compose para levantar front + back con un comando.
