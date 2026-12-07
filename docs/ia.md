# Desarrollo asistido por IA · normalizarIds

## Fragmento propuesto por la IA

```ts
valor.map(Number).filter(Boolean)
```

## Requisitos del contrato

- Si no es array → `[]`
- Solo enteros positivos (tipo `number`)
- Sin duplicados, conservando orden
- No mutar el array de entrada

## Por qué falla el fragmento

1. **Convierte strings/booleanos:** `Number("2")` → `2`, `Number(true)` → `1`. El contrato pide no convertir: `"2"` y `true` deben descartarse.
2. **`filter(Boolean)` admite valores problemáticos mal:** en realidad elimina `0` (bien) pero **no** elimina negativos (`-3` es truthy) ni decimales (`1.5` es truthy).
3. **No elimina duplicados:** `[2, 2]` seguiría con dos `2`.
4. **Asume que `valor` es array:** si no lo es, `.map` lanza.

Con entrada `[2, "2", 0, -3, 1.5, true, 2, 9]` el fragmento no entrega `[2, 9]`.

## Corrección

Usar `Array.isArray`, `typeof === "number"`, `Number.isInteger`, `> 0` y un `Set` para unicidad sin mutar el original (`packages/dominio/normalizarIds.ts`).

## Pruebas

- `normalizarIds([2, "2", 0, -3, 1.5, true, 2, 9])` → `[2, 9]`
- `normalizarIds(null)` → `[]`
- El array de entrada no cambia de longitud ni contenido
