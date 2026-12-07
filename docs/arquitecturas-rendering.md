# Arquitecturas de rendering · qué mirar

## `/catalogo` (SSR dinámico)

1. **Ver código fuente**: el HTML ya trae `<h1>Catálogo</h1>`, el conteo y las tarjetas.
2. **Network**: hay fetch a `/api/nexo/v1/catalogo` desde el servidor (no desde el navegador en el primer paint).
3. **Sin JavaScript**: las tarjetas siguen visibles; no hay botón Reclutar aquí.

## `/formacion` (SSR + cliente)

1. **Fuente**: HTML con misión y listado.
2. **Hydration**: `Planificador` (`"use client"`) enlaza los botones Reclutar.
3. **Sin JavaScript**: se ve el listado, pero Reclutar no funciona.

## `/acerca` (estática)

HTML fijo en build/cache. Sin fetch de catálogo.
