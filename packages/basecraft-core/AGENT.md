### General

- No usar comentarios. Si el código necesita comentarios para entenderse, es una señal de que los nombres no son claros, la redacción del código es deficiente o faltan variables que expresen mejor la intención.

- Evitar valores hardcodeados que no expresen claramente su propósito. Los valores numéricos como `0.5`, `1`, `2`, etc., deben extraerse a constantes con nombres descriptivos (*magic numbers*).

- Cuando una expresión sea compleja o su intención no resulte evidente, extraerla a una variable con un nombre descriptivo. Ej. de expresión compleja: `packagesPerBulk === 0 && unitPrice > 0 && bulkPrice > unitPrice;`.

### Testing General

- Crear el archivo de test en el mismo directorio que el archivo a testear.

- Seguir Arrange – Act – Assert (AAA).

- Leyendo solamente el testcase, se debe entender qué y cómo se está testeando.

  - Los mocks deben configurarse en el Arrange de cada testcase.
  - Los datos de los mocks deben ser coherentes entre sí (ej.: el total debe coincidir con la suma de los precios de los productos).

- Los nombres de los testcases deben expresar la intención, no la implementación. No debe aparecer implementaciones como: `null`, `true`, `AuthorizationError` o `undefined`.

- Los nombres de los testcases no deben hacer referencia a valores concretos usados en el escenario de prueba. Evitar incluir valores como `undefined`, `null`, `0`, `-0`, `"yes"`, `"no"`, `true`, `false`, etc. El nombre debe expresar la intención del caso de prueba, no los datos específicos usados para ejecutarlo.

- Los nombres de los testcases deben comenzar con `should...`.

- Prohibido usar strings hardcodeados con mayúsculas (ej.: `"Juan"`).

- Un `describe` raíz con el nombre del archivo sin extensión (ej.: `create-result.core.ts` → `create-result`).

- Si se testea un objeto con métodos, crear un `describe` por cada método.

- Cubrir todas las ramas lógicas y los casos límite (*edge cases*).

- Los valores esperados (*expected values*) deben ser explícitos e independientes de la implementación que se está testeando.
  - No usar funciones de producción para construir los resultados esperados.
  - No reutilizar la misma lógica de producción para calcular los valores esperados.
  - Priorizar valores concretos que permitan entender exactamente cuál es el resultado esperado leyendo únicamente el testcase.

### Testing Unitario

- Usar Vitest: `describe`, `expect` y `test`.

### Testing de DOM y Componentes TSX

- No realizar consultas al DOM directamente dentro de los `expect` o búsquedas de elementos dentro de otra búsqueda de elemento. Siempre asignar el elemento obtenido a una variable antes de realizar las verificaciones y/u operaciones.

- Usar una variable por cada elemento del DOM que se necesite consultar. Esto también aplica cuando se hacen múltiples consultas o búsquedas encadenadas.

- Los nombres de las variables deben expresar qué elemento representan, evitando nombres genéricos que dificulten entender el propósito de cada consulta.

- Las aserciones deben trabajar sobre las variables previamente declaradas, evitando mezclar consultas al DOM y verificaciones en una misma expresión.
