# Meta-frameworks · Next.js vs Vite

| | Next.js (`apps/web`) | Vite (`labs/vite`) |
|---|---|---|
| Rendering | App Router: Server Components + loading/error por ruta | SPA: todo en el cliente |
| Rutas | Sistema de archivos (`app/catalogo/page.tsx` → `/catalogo`) | Una sola página; rutas propias más adelante |
| Servidor | Node integrado (`next dev` / `next start`) | Solo bundler/dev server; sin SSR |
| Dominio | Reutiliza `packages/dominio` | Igual |
| Rol en el taller | App de producto | Laboratorio de experimentos |

Vite se mantiene como laboratorio. Next.js concentra rutas, loading y error boundary.
