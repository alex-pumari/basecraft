<p align="center">
  <img src="https://raw.githubusercontent.com/alex-pumari/basecraft/main/basecraft-logo.jpg" alt="Basecraft" width="100%" />
</p>

<p align="center">
  Tipos compartidos para mantener contratos consistentes entre las capas de tu aplicación.
</p>

---

`@basecraft/types` contiene solo tipos (y interfaces) para describir contratos entre capas: schemas, entidades, repositorios, servicios y casos de uso. No tiene código en runtime, por eso va como dependencia de desarrollo.

## Instalación

```bash
npm install -D @basecraft/types
```

## Principios

- La opcionalidad y la ausencia se representan mediante `undefined`, ya sea en el valor de un tipo o en el slot (key) de un objeto.
- Cada key de un objeto que representa una entidad es un `Field`.
- Los conceptos temporales se diferencian según la unidad o dimensión que representan. Por ejemplo, `TimeService` trabaja con horas, minutos y segundos, mientras que `DateService` trabaja con fechas.
- Los repositorios representan el acceso y almacenamiento de datos, mientras que los servicios encapsulan funcionalidades o integraciones externas que no tienen como responsabilidad almacenar información.
- Por ahora, los literales extienden de los primitivos `string | number | boolean`.
- El tipo `number` de TypeScript incluye `NaN` e `Infinity`, pero un `NumberSchema` describe solo números finitos. `@basecraft/core` rechaza `NaN`, `Infinity` y `-Infinity` en runtime, aunque el tipo no lo impida.

## Contenido

**Schemas**
- `BaseSchema`, `Schema`, `Shape`
- `StringSchema`, `NumberSchema`, `BooleanSchema`, `LiteralSchema`, `UnionSchema`, `ArraySchema`, `ObjectSchema`
- `OptionalSchema`, `NonOptionalSchema`, `OptionalSchemaKeys`
- `InferSchema`, `InferShape`, `NormalizedShapeObject`

**Entidades**
- `Entity`, `TimestampedEntity`
- `GeneratedField`, `IdentifierField`, `IsGeneratedField`
- `OmitGeneratedFields`, `ResolveGeneratedFields`

**Repositorios**
- `CreateRepository`, `ReadRepository`, `PaginatedReadRepository`, `UpdateRepository`, `DeleteRepository`
- `BulkCreateRepository`, `BulkUpdateRepository`, `BulkDeleteRepository`
- `PageResult`

**Consultas**
- `Filter`, `FilterGroup`, `FilterOperators`
- `Sort`, `SortDirection`
- `Pagination`

**Casos de uso**
- `UseCase`, `UseCaseOptions`, `UseCaseDependencies`, `UseCaseError`
- `Result`, `AsyncResult`
- `InferRole`, `InferCurrentUser`

**Servicios**
- `InstantService`, `TimeService`, `DateService`, `DateTimeService`, `ZonedDateTimeService` (fecha y hora)
- `CryptoService` (criptografía)
- `TokenGenerationService`, `TokenSigningService`, `TokenVerificationService`, `TokenDecodingService`, `TokenEncryptionService`, `TokenDecryptionService`, `TokenValidationService` (tokens)

**Utilidades de tipos**
- `Simplify`, `NonEmpty`, `IsOptionalKey`
- `IsUnion`, `IsLiteral`, `IsLiteralUnion`, `AreAllLiterals`

## Cambios en 5.0

- Literales primitivos con `LiteralSchema` y `literal(valor)`, para un único valor.
- `Schema<T>` distingue literales simples, uniones de literales y uniones mixtas.
- `object(shape)` infiere el tipo desde el shape.
- Nuevas utilidades: `IsUnion`, `IsLiteral`, `AreAllLiterals`, `IsLiteralUnion`.

## Deprecado

- `in` en `string` y `number`: eliminado. Usá `literal` o `union`.
- `object<T>(...)`: eliminado. El tipo se infiere desde el shape.
