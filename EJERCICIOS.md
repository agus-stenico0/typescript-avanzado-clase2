# 🥋 Katas — Clase 2

> Timebox visible. Cuando suena, se resuelve en vivo y se sigue.
> El objetivo es práctica con presión, como en el trabajo.

---

## 🥋 Kata 1 — Utility types contra reloj

**Timebox: 20 minutos**
**Carpeta:** `01-generics-utility/`

Partís de un tipo `Producto`. Derivá (sin reescribir interfaces a mano) en `src/utility.ts`:

1. `ProductoPreview` → solo `id`, `nombre`, `precio` (usá `Pick`).
2. `ProductoNuevo` → todo menos `id` (usá `Omit`).
3. `ProductoUpdate` → todo opcional (usá `Partial`).
4. `IndiceProductos` → diccionario `id → Producto` (usá `Record`).
5. `TipoCarrito` → el tipo que devuelve la función `crearCarrito` (usá `ReturnType`).

### Aprobado ✅

- [ ] Los 5 tipos derivados del tipo fuente, sin copiar props a mano.
- [ ] `npm run typecheck` pasa.
- [ ] Cero `any`.

---

## 🥋 Kata 2 — Función genérica reutilizable

**Timebox: 25 minutos**
**Carpeta:** `01-generics-utility/`

En `src/generics.ts` implementá una función genérica `agruparPor`:

- Recibe un array de objetos y una clave de ese objeto.
- Agrupa los elementos por el valor de esa clave y los devuelve en un diccionario.
- El tipado tiene que ser lo suficientemente estricto para que TypeScript te avise si pasás una clave que no existe en el objeto.

```ts
// Uso esperado:
const productos = [
  { nombre: "Mouse", categoria: "tech" },
  { nombre: "Teclado", categoria: "tech" },
  { nombre: "Silla", categoria: "hogar" },
];

agruparPor(productos, "categoria");
// { tech: [Mouse, Teclado], hogar: [Silla] }

agruparPor(productos, "precio"); // ← TS tiene que quejarse en tiempo de compilación
```

### Aprobado ✅

- [ ] La firma es genérica y no usa `any`.
- [ ] TypeScript rechaza en compilación una clave que no existe en el objeto.
- [ ] Funciona con cualquier tipo de objeto, no solo `Producto`.
- [ ] Podés explicar por qué la restricción evita un bug.

> 🗣️ **Defendé tu código:** te van a pedir que expliques `keyof T` y por qué la restricción evita un bug.

---

## 🥋 Kata 3 — Tipar una respuesta de API real

**Timebox: 30 minutos**
**Carpeta:** `02-tipar-api/`

Usás una API pública real: **DummyJSON** (`https://dummyjson.com/products`).

En `src/api.ts`:

1. Mirá la forma real del JSON (está pegada en `RESPUESTA-EJEMPLO.json`) y tipá la respuesta — incluida la anidación. Tipá solo los campos que un e-commerce usaría.
2. Implementá una función tipada que devuelva los productos. Tiene que manejar el caso en que la petición falla.
3. Una petición puede estar en distintos estados: cargando, con datos, con error. Modelá esos estados con TypeScript de forma que sea imposible representar un estado inválido, y escribí una función que los maneje todos sin que el compilador se queje.

### Aprobado ✅

- [ ] Las interfaces reflejan la estructura real (incluida la anidación).
- [ ] La función de fetch está tipada, sin `any`, y maneja el error de red.
- [ ] Los estados de la petición son un tipo que hace imposible, por ejemplo, tener `datos` y `error` al mismo tiempo.
- [ ] El manejo de estados es exhaustivo: el compilador avisa si falta un caso.

> 🪤 **Trampa:** el JSON tiene más campos de los que necesitás. No tipes todo: tipá lo que tu app usa. Decidir qué NO tipar es parte de la kata.

---

## 🏁 Cierre

1. Revisá tu checklist de salida en el [README](./README.md).
2. `SOLUCIONES.md` **solo después de intentar**.
3. **Abrí `proyecto-ecommerce-spec/` y leé el spec completo**: esta semana arranca el proyecto madre.
