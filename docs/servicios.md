# Fronteras de NEXO

```
Navegador → BFF Next.js → catálogo público
                       → base de datos
```

GET catálogo: sin sesión, solo lectura.  
POST equipo: sesión verificada en servidor.

## Flujo de lectura

1. El navegador pide `/catalogo` al BFF (`apps/web`).
2. El servidor Next hace `GET` al catálogo público.
3. Valida con Zod (`parsearCatalogo`) y renderiza HTML.
4. No hay cookie de sesión: cualquiera puede leer.

## Flujo de escritura

1. El navegador envía `POST /api/.../equipo` al BFF (no directo a la API pública).
2. El BFF verifica sesión y dueño del recurso.
3. Si es válido, persiste en la base de datos.
4. Si no, responde 401/403. Ocultar un botón en la UI no basta: la protección es en el servidor.

## Métodos y estados observados en Network

Comando: `curl.exe -i https://frontend-ucaldas-yanethm.fly.dev/api/nexo/v1/heroes`

- Método: `GET`
- Estado: `200 OK`
- Headers relevantes:
  - `content-type: application/json; charset=utf-8`
  - `access-control-allow-origin: *`
  - `access-control-allow-methods: GET, OPTIONS`
  - `cache-control: public, max-age=300`
- Cuerpo: JSON con `count`, `results` (héroes públicos). Sin tokens ni datos de usuario.

## Datos que nunca deben llegar al navegador

- Secretos de sesión / cookies HttpOnly del servidor
- Credenciales de base de datos
- Tokens de servicio o API keys privadas
- IDs internos de otros usuarios / formaciones ajenas
- Cualquier campo que permita impersonar o escribir sin auth

## Origen permitido y configuración CORS

- API pública de lectura: `Access-Control-Allow-Origin: *` y métodos `GET, OPTIONS`.
- Escritura (POST equipo): no debe abrirse con `*`. El BFF Next en el mismo origen recibe el POST; la sesión se valida ahí. CORS laxo en escritura permitiría forjar peticiones desde otros sitios.

## Por qué un GET público no guarda equipos

Solo lectura: el endpoint no acepta mutaciones (CORS solo `GET, OPTIONS`). Guardar exige un contrato de escritura con sesión en el BFF/servidor.

## Por qué ocultar un botón no protege la operación

La UI es cosmético. Un cliente puede llamar al endpoint a mano. La autorización debe rechazar en servidor aunque el botón no exista.
