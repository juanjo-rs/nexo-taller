# Evidencias de NEXO

Cada tema necesita implementación y prueba. Este archivo no es una calificación.

## Módulo 3 · Gestores de paquetes

Archivo y símbolo:
Prueba o captura:
Qué aprendí:
Pendiente:

## Módulo 4 · Primer proyecto React y Vite

Archivo y símbolo:
Prueba o captura:
Qué aprendí:
Pendiente:

## Módulo 3 · TypeScript profundizado

Archivo y símbolo:
Prueba o captura:
Qué aprendí:
Pendiente:

## Módulo 3 · Funciones flecha y anónimas

Archivo y símbolo:
Prueba o captura:
Qué aprendí:
Pendiente:

## Módulo 3 · Recorrer arrays y objetos

Archivo y símbolo:
Prueba o captura:
Qué aprendí:
Pendiente:

## Módulo 3 · Spread y rest

Archivo y símbolo:
Prueba o captura:
Qué aprendí:
Pendiente:

## Módulo 3 · JavaScript moderno

Archivo y símbolo:
Prueba o captura:
Qué aprendí:
Pendiente:

## Módulo 3 · Funciones síncronas y asíncronas

Archivo y símbolo:
Prueba o captura:
Qué aprendí:
Pendiente:

## Módulo 4 · Hooks desde cero

Archivo y símbolo:
Prueba o captura:
Qué aprendí:
Pendiente:

## Módulo 5 · Gestión de estado global

Archivo y símbolo:
Prueba o captura:
Qué aprendí:
Pendiente:

## Módulo 5 · Formatos de intercambio

Archivo y símbolo:
Prueba o captura:
Qué aprendí:
Pendiente:

## Módulo 4 · Componentes UI modernos

Archivo y símbolo:
Prueba o captura:
Qué aprendí:
Pendiente:

## Módulo 3 · Tooling y flujo de desarrollo

Archivo y símbolo: `.prettierrc.json`, `eslint.config.js`, scripts `lint` / `format:check`, alias `@`
Prueba o captura: `npm run format:check`, `npm run lint`, `npm run typecheck`
Qué aprendí: Prettier y ESLint detectan formato/reglas; el alias `@` resuelve en Vite y TypeScript
Pendiente: Abrir PR y anotar la revisión aquí cuando exista remoto

## Módulo 3 · Testing frontend

Archivo y símbolo: `tests/dominio.test.ts`, `tests/catalogo.test.tsx`, `tests/e2e/persistencia.spec.ts`
Prueba o captura: `npx vitest run` (coste, roles, redondeo, carga/error/reintento)
Qué aprendí: Vitest + Testing Library cubren dominio y estados del catálogo; Playwright valida UI y rechazo de auth
Pendiente: `npx playwright install` y `npm run test:e2e` con el servidor

## Módulo 4 · Meta-frameworks

Archivo y símbolo: `apps/web` (layout, `/catalogo`, `/formacion`, `loading.tsx`, `error.tsx`), `docs/meta-frameworks.md`
Prueba o captura: `cd apps/web && npm run dev` → `/catalogo` muestra loading y luego héroes
Qué aprendí: Next App Router da loading/error por ruta; Vite sigue como laboratorio
Pendiente:

## Módulo 4 · Arquitecturas de rendering

Archivo y símbolo: `lib/catalogoServidor.ts`, `catalogo/page.tsx`, `CatalogoFiltrable`, `loading.tsx` / `error.tsx`
Prueba o captura: `cd apps/web && npm run build && npm start`; `/catalogo` carga con no-store y filtro en cliente
Qué aprendí: fetch en servidor con cache no-store; HTML inicial + filtro hidratado
Pendiente:

## Módulo 5 · Servicios web

Archivo y símbolo: `docs/servicios.md`, `apps/web/lib/servicios.ts`
Prueba o captura: `obtenerHeroes` / `obtenerHeroe` / `crearEquipo` con Bearer; HTTP y red propagan Error
Qué aprendí: GET público paginado; POST con token; fallos HTTP llevan status
Pendiente:

## Módulo 5 · REST API

Archivo y símbolo: `packages/dominio/paginar.ts`, `apps/web/lib/operaciones.ts`, `apps/web/app/api/equipos`
Prueba o captura: 12 métodos CRUD equipos/asignaciones; 204 sin JSON; errores con status y mensaje
Qué aprendí: listar/obtener/crear/PUT/PATCH/DELETE con Bearer; propaga 400–409 y red
Pendiente:

## Módulo 5 · Autenticación y autorización

Archivo y símbolo: Auth.js (`auth.ts`), `apps/web/lib/autenticacion.ts`, `docs/pruebas-acceso.md`
Prueba o captura: registro/login → Sesion; me/logout con Bearer; 204 sin JSON; alias repetido/red con status+mensaje
Qué aprendí: el cliente no elige el rol; token en memoria; 401 limpia sesión
Pendiente:

## Módulo 5 · Formularios complejos

Archivo y símbolo: `lib/formulario.ts` (`equipoSchema` + `leerFormulario`), `FormularioEquipo.tsx`
Prueba o captura: `leerFormulario` recorta nombre y convierte IDs; RHF+zodResolver; solo envía si success
Qué aprendí: FormData → number[]; unicidad 2–4; errores por campo y del servidor
Pendiente:

## Módulo 5 · APIs type-safe

Archivo y símbolo: `apps/web/lib/respuestaEquipo.ts` (`esEquipo`, `interpretarEquipo`)
Prueba o captura: `cd apps/web && npm run build`; respuesta con id string → `{ok:false}`; Equipo válido se conserva
Qué aprendí: type guard en runtime; no usar `as` sobre JSON dudoso
Pendiente:

## Módulo 5 · GraphQL

Archivo y símbolo: `apps/web/lib/consultas.ts`
Prueba o captura: `consultarMision` / `asignarEquipo` POST `/graphql`; HTTP 200 con `errors` se rechaza
Qué aprendí: query y mutation en la misma ruta; Bearer solo en la mutación
Pendiente:

## Módulo 4 · Reactividad y signals

Archivo y símbolo: `labs/signals/src/presupuesto.ts`
Prueba o captura: `crearPresupuesto(100); añadir(25); añadir(30)` → disponible 45; `retirar(0)` → 70
Qué aprendí: signal + computed; arrays inmutables; presupuestos independientes
Pendiente:

## Módulo 6 · WebAssembly

Archivo y símbolo: `wasm/potencia.wat` (export `media`)
Prueba o captura: `media(60,61,61)≈60.666…`; `media(0,0,0)=0`; (luego) `wat2wasm` → `labs/vite/public/potencia.wasm`
Qué aprendí: media f64 sin redondear; fallback JS al final si hace falta
Pendiente: compilar e integrar en Vite al probar la app

## Módulo 6 · Performance web

Archivo y símbolo: `apps/web/lib/cacheCatalogo.ts`
Prueba o captura: dos `obtener()` = una carga; `invalidar()` fuerza recarga; error no se cachea
Qué aprendí: deduplicación de promesas; invalidar no deja que un pending viejo pise la caché
Pendiente: cablear botón Actualizar y Lighthouse al probar la app

## Módulo 6 · Desarrollo asistido por IA

Archivo y símbolo: `packages/dominio/normalizarIds.ts`, `docs/ia.md`
Prueba o captura: `[2,"2",0,-3,1.5,true,2,9]` → `[2,9]`; el snippet IA falla al convertir/duplicar
Qué aprendí: revisar propuestas de IA contra el contrato (tipos, unicidad, inmutabilidad)
Pendiente:

## Módulo 6 · CI/CD y DevOps

Archivo y símbolo: `.github/workflows/ci.yml` · job `verificar`
Prueba o captura: push/PR → checkout + Node 22 + ci/lint/typecheck/test/build; fallo detiene antes de build
Qué aprendí: pasos separados fallan el job por defecto; no usar continue-on-error
Pendiente:

## Módulo 6 · Despliegue en producción

Archivo y símbolo: `scripts/comprobarPublicacion.ts`
Prueba o captura: 200/503 → lista false; red+200 → frontend null, api 200, lista false
Qué aprendí: normalizar barras y tratar fallo de red como null sin perder la otra respuesta
Pendiente:

## Módulo 6 · Profesionalización frontend

Archivo y símbolo: `packages/dominio/revisarEntrega.ts`
Prueba o captura: falta 19 → `{lista:false,faltantes:[19]}`; 29 únicas completas → `lista:true`
Qué aprendí: exactamente una evidencia completa por paso; duplicados = faltante
Pendiente:

## Módulo 6 · Sistema de diseño · Tokens primitivos

Archivo y símbolo: `packages/estilos/primitivos.css`
Prueba o captura: 18 colores + 2 fuentes en `:root` con valores de referencia
Qué aprendí: primitivos nombran tinta/pino/lima…; los componentes usarán semánticos
Pendiente:

## Módulo 6 · Sistema de diseño · Tokens semánticos

Archivo y símbolo: `packages/estilos/semanticos.css`
Prueba o captura: `--color-*` → `var(--nexo-…)`; `.tema-formacion` cambia acento a oro
Qué aprendí: componentes usan semánticos; el tema de formación no toca componentes
Pendiente:

## Módulo 6 · Sistema de diseño · Escalas

Archivo y símbolo: `packages/estilos/escalas.css`
Prueba o captura: 13px→0.8125rem; clamp títulos; radios 6/8/14; sombras #0004/#0008; 180/250/450ms
Qué aprendí: rem escala con la fuente raíz; clamp orden min/preferido/max
Pendiente:

## Módulo 6 · Sistema de diseño · Estilos base

Archivo y símbolo: `packages/estilos/base.css`
Prueba o captura: body/títulos/foco con tokens; .kicker .boton-primario .superficie; reduced-motion
Qué aprendí: componentes solo usan var(); el tema cambia el acento sin tocar el botón
Pendiente: cablear imports en Vite al probar la app

## Módulo 6 · Sistema de diseño · Contraste

Archivo y símbolo: `packages/estilos/contraste.ts`, `tests/contraste.test.ts`
Prueba o captura: contraste(#c9ee85,#0c181a)=13.82; #777/#fff AA solo si grande; borde #304243/#0c181a≈1.71
Qué aprendí: el borde no alcanza AA de texto; por eso los campos usan `--color-borde-fuerte` (salvia) para el contorno perceptible
Pendiente:

## Módulo 6 · Sistema de diseño · Tokens en Next.js

Archivo y símbolo: `apps/web/app/globals.css`
Prueba o captura: 4 `@import` (primitivos→escalas→semánticos→base) + fuentes next/font
Qué aprendí: Vite y Next comparten `packages/estilos`; next/font alimenta `--nexo-fuente-*`
Pendiente: layout.tsx / next.config y build al probar la app

## Módulo 6 · Sistema de diseño · Componentes con tokens

Archivo y símbolo: `apps/web/components/TarjetaHeroe.module.css`
Prueba o captura: tarjeta/hover/seleccionada solo con var(); sin # en módulos; reduced-motion
Qué aprendí: `.seleccionada` usa `--color-acento` → dorado en `.tema-formacion` sin reglas extra
Pendiente: cablear TarjetaHeroe.tsx al probar la app
