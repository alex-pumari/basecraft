<p align="center">
  <img src="https://raw.githubusercontent.com/alex-pumari/basecraft/main/basecraft-logo.jpg" alt="Basecraft" width="100%" />
</p>

<p align="center">
  Esquemas de validación, validadores, casos de uso y resultados tipados para Clean Architecture.
</p>

---

`@basecraft/core` contiene las implementaciones: los builders de schemas, el validador de requests, la creación de casos de uso y utilidades. Los tipos que implementa vienen de [`@basecraft/types`](../basecraft-types/README.md).

## Instalación

```bash
npm install @basecraft/core
```

## Principios

- Un `undefined` no es un valor. La opcionalidad se marca con `.optional()` en el slot del schema.
- Cada regla devuelve un schema nuevo. Los schemas no se mutan.
- Los literales extienden de los primitivos `string | number | boolean`.
- Los números deben ser finitos. `NaN`, `Infinity` y `-Infinity` son rechazados por `number()`, por `optional()` y por las uniones o los objetos que los contienen.

## Contenido

**Schemas**
- `string()`, `number()`, `boolean()`
- `literal(valor)`, `union(...schemas)`
- `array(item?)`, `object(shape)`

**Reglas por schema**
- `min`, `max`, `email`, `contains`, `equal` (string)
- `int`, `positive`, `negative`, `decimal`, `equal`, `gt`, `gte`, `lt`, `lte` (number)
- `min`, `max`, `contains` (array)
- `strict`, `nonEmpty` (object)
- `equal` (boolean)
- `optional` (todos)

**Casos de uso**
- `createUseCase`
- `createRequestValidator`
- `userHasRole`
- `result` (`isError`, `isSuccess`)

**Utilidades**
- `isString`, `isNumber`, `isFiniteNumber`, `isObject`, `isDeepEqual`, `isSchema`

## Cambios en 4.0

- `literal(valor)` para un único valor primitivo.
- `object(shape)` infiere el tipo desde el shape. Se elimina `object<T>(...)`.
- `array` no acepta schemas opcionales como ítem.
- `union` no acepta schemas opcionales.
- `isSchema` valida lo mínimo que necesita un schema.

## Deprecado

- `in` en `string` y `number`: eliminado. Usá `literal` o `union`.
- `object<T>(...)`: eliminado. El tipo se infiere desde el shape.
