# Sitio web de Kernel & Bias

Página corporativa de **Kernel & Bias** con **Payfy** como producto principal.
Construida con [Next.js 16](https://nextjs.org) (App Router + Turbopack), React 19,
TypeScript y Tailwind CSS 4. Todas las rutas se prerenderizan como contenido
estático, por lo que el sitio puede desplegarse en cualquier plataforma.

## Desarrollo

```bash
npm install
npm run dev      # servidor de desarrollo en http://localhost:3000
npm run build    # build de producción → export estático en out/
npx serve out    # servir localmente el export estático
npx eslint .     # linter
```

> El proyecto usa `output: "export"` (ver `next.config.ts`): el build genera
> el sitio completo como archivos estáticos en `out/`. `next start` no aplica
> en este modo.

## Estructura

| Ruta                 | Contenido                                              |
| -------------------- | ------------------------------------------------------ |
| `/`                  | Inicio: hero de Payfy, problema, cómo funciona, producto, beneficios, visión y CTA |
| `/payfy`             | Página de producto: solución, arquitectura, especificaciones, roadmap y FAQ |
| `/comprar`           | Preventa: qué incluye, pasos de compra, ventas por volumen y FAQ |
| `/nosotros`          | Misión, visión, filosofía y origen del nombre          |
| `/contacto`          | Canales de atención, horario y habeas data             |
| `/legal/privacidad`  | Política de tratamiento de datos (Ley 1581 de 2012)    |
| `/legal/terminos`    | Términos y condiciones                                 |
| `/legal/cookies`     | Política de cookies                                    |

Además se generan automáticamente: `sitemap.xml`, `robots.txt`,
`manifest.webmanifest`, favicon (`app/icon.tsx`) e imagen Open Graph
(`app/opengraph-image.tsx`).

## Identidad visual

- **Blanco y negro** (los colores de la marca) con **modo claro y oscuro
  automático** según la preferencia del sistema (`prefers-color-scheme`).
  - Modo claro: fondo `#fafafa`, texto `#131316`.
  - Modo oscuro: fondo `#121216` (negro suavizado), texto `#f4f4f6`.
- **Azul señal**: el tercer color, inspirado en el LED azul de estado del
  dispositivo Payfy. `#2e63f0` en modo claro y `#5c8aff` en modo oscuro.
- Grises fríos complementarios para superficies, bordes y texto secundario,
  definidos por esquema.
- Tipografías: **Space Grotesk** (títulos), **Inter** (texto) y
  **JetBrains Mono** (etiquetas técnicas).

Los tokens son semánticos (`canvas`, `ink`, `surface`, `elevated`, `line`,
`muted`, `faint`, `accent`) y viven en `app/globals.css`; cambian de valor
según el esquema, así que los componentes no necesitan clases `dark:` salvo
para intercambiar los logos PNG. Los datos de la empresa están en
`lib/site.ts`.

El dispositivo del hero es una ilustración CSS/SVG
(`components/payfy-device.tsx`). Existe también un render del producto en
`public/brand/payfy-device.png` que actualmente **no se usa** en el sitio;
si se decide usarlo, tener en cuenta que es generado por IA y contiene
erratas visibles de cerca («Bancolombla», «DAVlpiata», «Tu pago ve
confirma», «kernelbies.com»).

## ⚠️ Antes de lanzar a producción

Actualiza los valores marcados con `TODO` en [`lib/site.ts`](lib/site.ts):

1. **Dominio** (`site.url`): hoy usa `https://kernelybias.com` como marcador.
   Afecta sitemap, robots, canonicals y Open Graph.
2. **WhatsApp** (`site.whatsapp`): número de WhatsApp Business real en formato
   internacional sin `+` (ej. `57300...`).
3. **Redes sociales** (`site.social`): confirma las URLs definitivas de cada perfil.
4. **Correos**: verifica que `contacto@` y `ventas@` existan en tu dominio.
5. **Legal**: cuando exista la sociedad constituida, agrega razón social y NIT
   en `site.legalName` y revisa las páginas de `/legal`.

## Despliegue en Cloudflare

El build genera un sitio 100 % estático en `out/`, ideal para Cloudflare.

**Opción A — Conectado a Git (recomendada):**

1. Sube el proyecto a un repositorio (GitHub/GitLab).
2. En el [panel de Cloudflare](https://dash.cloudflare.com) → *Workers &
   Pages* → *Create* → *Pages* → *Connect to Git*.
3. Configura:
   - **Root directory:** `web`
   - **Build command:** `npm run build`
   - **Build output directory:** `out`
4. Cada `git push` desplegará automáticamente. Luego puedes asociar el
   dominio propio en *Custom domains*.

**Opción B — Subida directa sin Git (Wrangler):**

```bash
cd web
npm run build
npx wrangler login          # la primera vez
npx wrangler pages deploy out --project-name kernelybias
```

También funciona en cualquier otro hosting estático (Vercel, Netlify,
GitHub Pages, S3+CloudFront).

> Nota: el build descarga las fuentes de Google en tiempo de compilación,
> por lo que requiere acceso a internet (estándar en cualquier CI/CD).
