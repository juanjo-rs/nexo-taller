# Casos de acceso

Proveedor de sesiones: **Auth.js (next-auth v5)** con Credentials de laboratorio (en producción: OAuth/OIDC del proveedor oficial).

Ubicación de la verificación en servidor:
- `apps/web/lib/sesion.ts` → `sesionDesdeRequest` (cookie Auth.js o Bearer de lab)
- `apps/web/app/api/equipos/**` → identidad + dueño (`ownerId`)
- `apps/web/app/api/misiones/publicar/route.ts` → rol `coordinador` desde sesión (nunca desde el body)

Usuarios lab: `operador-a`, `operador-b`, `coordinador` · clave `nexo`

## Casos

### Sin sesión → crear equipo → 401

```bash
curl.exe -i -X POST http://localhost:3000/api/equipos -H "Content-Type: application/json" -d "{\"nombre\":\"Prueba\",\"heroeIds\":[1,2]}"
```

Resultado esperado: **401** `No autenticado`

### Operador A → editar equipo de B → 403 o 404

1. Crear con B: `Authorization: Bearer operador-b`
2. PATCH ese `id` con `Authorization: Bearer operador-a`

Resultado esperado: **403** Prohibido

### Operador → publicar misión → 403

```bash
curl.exe -i -X POST http://localhost:3000/api/misiones/publicar -H "Authorization: Bearer operador-a" -H "Content-Type: application/json" -d "{\"nombre\":\"Raid\",\"presupuesto\":10}"
```

Resultado esperado: **403** (rol operador; el body no puede elevar privilegios)

### Coordinador → publicar misión válida → éxito

```bash
curl.exe -i -X POST http://localhost:3000/api/misiones/publicar -H "Authorization: Bearer coordinador" -H "Content-Type: application/json" -d "{\"nombre\":\"Raid\",\"presupuesto\":10}"
```

Resultado esperado: **201** con `ok: true`

### Cerrar sesión → repetir escritura → 401

Sin header Authorization (o tras `signOut` en `/login`):

```bash
curl.exe -i -X POST http://localhost:3000/api/equipos -H "Content-Type: application/json" -d "{\"nombre\":\"Otra\",\"heroeIds\":[1]}"
```

Resultado esperado: **401**

## Resultado y evidencia por caso

| Caso | Resultado |
|------|-----------|
| Sin sesión crear | 401 |
| A edita equipo de B | 403 |
| Operador publica | 403 |
| Coordinador publica | 201 |
| Sin sesión otra vez | 401 |

Nota: cambiar `rol` o `ownerId` en el JSON del cliente no concede acceso; el servidor ignora esos campos.
