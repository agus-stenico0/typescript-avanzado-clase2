# 🧩 Clase 2 — TypeScript Intermedio + Tooling

> **Módulo 2 · Full Stack Developer** — React · TypeScript · TailwindCSS
> Duración: 2 horas · **Poca teoría, mucha práctica.**

---

## 🎯 Objetivo de la clase

Tipar lo que de verdad aparece en proyectos reales: **respuestas de API, funciones genéricas y utilidades**. Y dejar el tooling de calidad (ESLint + Prettier sobre Husky) trabajando solo.

Al terminar, tenés que poder:

1. Escribir una **función / componente genérico** y explicar para qué sirve.
2. Usar los **utility types** clave sin buscarlos en Google cada vez.
3. **Tipar la respuesta de una API** real y consumirla sin un solo `any`.
4. Tener **ESLint + Prettier integrados a Husky/lint-staged** rechazando código sucio antes del commit.

> ⚠️ **Regla de oro del módulo:** podés usar IA, pero **solo entregás lo que podés explicar**. Hoy de nuevo hay _"defendé tu código"_.

> 🚀 **Novedad de esta clase:** arranca el **PROYECTO MADRE** — un e-commerce que vas a construir y arrastrar las próximas 5 semanas. Mirá la carpeta `proyecto-ecommerce-spec/` al final.

---

## 🗂️ Estructura del repositorio

```
clase-02-typescript-intermedio/
├── README.md                  ← Estás acá. TODA la teoría.
├── EJERCICIOS.md              ← Katas con timebox.
├── SOLUCIONES.md              ← Después de intentar.
├── 01-generics-utility/       ← Mini 1: generics + utility types
└── 02-tipar-api/              ← Mini 2: tipar respuestas de API
```

> El **proyecto madre** vive en un repo aparte (`proyecto-ecommerce-spec/`): es tuyo, individual, y lo arrancás esta semana.

---

## ⏱️ Agenda (2 horas)

| Tiempo      | Bloque              | Qué hacemos                                                                                      |
| ----------- | ------------------- | ------------------------------------------------------------------------------------------------ |
| 0:00 – 0:25 | **Concepto mínimo** | Generics · utility types · `enum` · `as const` · intersections · tipar API · narrowing · tooling |
| 0:25 – 0:50 | **Kata 1**          | Utility types contra reloj                                                                       |
| 0:50 – 1:20 | **Kata 2**          | Función genérica reutilizable                                                                    |
| 1:20 – 1:25 | Pausa               | ☕                                                                                               |
| 1:25 – 1:55 | **Kata 3**          | Tipar una respuesta de API real                                                                  |
| 1:55 – 2:00 | Cierre              | "Defendé tu código" + **lanzamiento del proyecto madre**                                         |

---

# 📚 PARTE TEÓRICA

## 1. Generics: tipos que reciben parámetros

Un genérico es **un tipo que toma otro tipo como parámetro**, igual que una función toma argumentos. Sirve para escribir código reutilizable **sin perder el tipado**.

### El problema que resuelve

```ts
// Sin generics: o uso any (malo) o repito la función por cada tipo
function primeroAny(lista: any[]): any {
  return lista[0]; // perdí todo el tipado 😞
}

const n = primeroAny([1, 2, 3]); // n es any, no number
```

```ts
// Con generics: una sola función, tipado perfecto
function primero<T>(lista: T[]): T {
  return lista[0];
}

const n = primero([1, 2, 3]); // n es number ✅
const s = primero(["a", "b"]); // s es string ✅
```

`<T>` es un **parámetro de tipo**. TS lo completa solo según lo que le pasás. No hace falta escribir `primero<number>([1,2,3])`, lo infiere.

### Genéricos con restricciones (`extends`)

A veces querés que el tipo cumpla un mínimo. `extends` lo restringe.

```ts
// T puede ser cualquier cosa que tenga una propiedad `id`
function getById<T extends { id: number }>(
  items: T[],
  id: number,
): T | undefined {
  return items.find((item) => item.id === id);
}

getById([{ id: 1, nombre: "Ada" }], 1); // ✅
getById([{ nombre: "sin id" }], 1); // ❌ no tiene `id`
```

### Componente genérico (lo vas a usar en el proyecto)

```tsx
interface ListaProps<T> {
  items: T[];
  render: (item: T) => React.ReactNode;
}

function Lista<T>({ items, render }: ListaProps<T>) {
  return (
    <ul>
      {items.map((item, i) => (
        <li key={i}>{render(item)}</li>
      ))}
    </ul>
  );
}

// Uso: TS sabe que `p` es Producto adentro del render
<Lista items={productos} render={(p) => <span>{p.nombre}</span>} />;
```

### `keyof` y `typeof` — operadores de tipo

`keyof` extrae las **claves de un tipo** como un string union. `typeof` obtiene el **tipo de un valor** en tiempo de compilación.

```ts
// keyof: devuelve las claves del tipo como union literal
type ClavesProducto = keyof Producto; // "id" | "nombre" | "precio"

// Se usa para restringir genéricos (esto es lo que hace la Kata 2):
function obtenerValor<T, K extends keyof T>(obj: T, clave: K): T[K] {
  return obj[clave];
}

const p = { id: 1, nombre: "Mouse", precio: 5000 };
obtenerValor(p, "nombre"); // devuelve string ✅
obtenerValor(p, "stock"); // ❌ "stock" no existe en el tipo
```

```ts
// typeof: infiere el tipo de un valor en tiempo de compilación
const config = { entorno: "prod", version: 3 };
type Config = typeof config; // { entorno: string; version: number }
```

> 💡 En la Kata 2 vas a usar `K extends keyof T` — ahora sabés qué significa cada parte.

---

## 2. Utility types clave

TypeScript trae tipos "utilitarios" que **transforman otros tipos**. Estos 5 son los que vas a usar todo el tiempo.

Partimos de este tipo base:

```ts
interface Producto {
  id: number;
  nombre: string;
  precio: number;
  stock: number;
}
```

### `Partial<T>` — todas las props opcionales

```ts
// Para updates: solo mando lo que cambia
function actualizarProducto(id: number, cambios: Partial<Producto>) {
  /* ... */
}

actualizarProducto(1, { precio: 9999 }); // ✅ no hace falta mandar todo
```

### `Pick<T, K>` — me quedo con algunas props

```ts
type ProductoPreview = Pick<Producto, "id" | "nombre" | "precio">;
// { id: number; nombre: string; precio: number }  — sin stock
```

### `Omit<T, K>` — saco algunas props

```ts
type ProductoNuevo = Omit<Producto, "id">;
// todo menos id (porque el id lo genera el backend al crear)
```

### `Record<K, V>` — diccionario tipado

```ts
type StockPorCategoria = Record<string, number>;
const stock: StockPorCategoria = { electro: 12, hogar: 5 };
```

### `ReturnType<F>` — el tipo que devuelve una función

```ts
function crearCarrito() {
  return { items: [] as Producto[], total: 0 };
}
type Carrito = ReturnType<typeof crearCarrito>;
// { items: Producto[]; total: number }
```

### `Required<T>` — todas las props obligatorias

El opuesto de `Partial`. Convierte props opcionales en obligatorias.

```ts
interface ConfigUI {
  tema?: string;
  idioma?: string;
  timeout?: number;
}

type ConfigCompleta = Required<ConfigUI>;
// { tema: string; idioma: string; timeout: number }

function inicializar(config: ConfigCompleta) {
  /* ... */
}
inicializar({ tema: "oscuro", idioma: "es", timeout: 3000 }); // ✅
inicializar({ tema: "oscuro" }); // ❌ faltan idioma y timeout
```

### `Readonly<T>` — props de solo lectura

Previene mutación accidental. Útil en props de React y estado inmutable.

```ts
type ProductoInmutable = Readonly<Producto>;

const prod: ProductoInmutable = {
  id: 1,
  nombre: "Mouse",
  precio: 5000,
  stock: 2,
  categoria: "tech",
};
prod.precio = 9000; // ❌ Error: no se puede asignar a una propiedad de solo lectura
```

> En React las props ya son `Readonly` implícitamente, pero en stores y servicios lo ponés vos explícitamente.

> ✅ **Regla práctica:** definí UN tipo "fuente de verdad" (ej. `Producto`) y **derivá** los demás con utility types. No copies y pegues interfaces casi iguales: si cambia el modelo, cambian todas solas.

---

## 3. `enum` y `as const`

### `enum` — valores nombrados y fijos

Un `enum` define un **conjunto cerrado de constantes con nombre**. TypeScript no deja pasar ningún valor fuera del conjunto.

```ts
enum EstadoPedido {
  Pendiente = "pendiente",
  Pagado = "pagado",
  Enviado = "enviado",
  Entregado = "entregado",
}

function procesarPedido(estado: EstadoPedido) {
  if (estado === EstadoPedido.Pagado) {
    /* lógica de pago */
  }
}

procesarPedido(EstadoPedido.Pagado); // ✅
procesarPedido("pagado"); // ❌ TS exige el enum, no el string crudo
```

**Dos variantes de `enum`:**

- **Numérico** (por defecto): `Pendiente = 0, Pagado = 1, …` — compacto pero poco legible en logs.
- **String** (recomendado): cada valor lleva su literal explícito, como el ejemplo de arriba.

### `as const` — la alternativa moderna

`as const` convierte un objeto en un **literal tipado e inmutable**, sin generar código JavaScript extra. Es lo que prefiere la comunidad React/TypeScript moderna.

```ts
const ESTADO_PEDIDO = {
  Pendiente: "pendiente",
  Pagado: "pagado",
  Enviado: "enviado",
  Entregado: "entregado",
} as const;

// Extraés el tipo de los valores con typeof + keyof:
type EstadoPedido = (typeof ESTADO_PEDIDO)[keyof typeof ESTADO_PEDIDO];
// "pendiente" | "pagado" | "enviado" | "entregado"

function procesarPedido(estado: EstadoPedido) {
  /* ... */
}

procesarPedido(ESTADO_PEDIDO.Pagado); // ✅
procesarPedido("pagado"); // ✅ acepta el string literal directamente
procesarPedido("cancelado"); // ❌
```

|                         | `enum`                      | `as const`      |
| ----------------------- | --------------------------- | --------------- |
| Genera código JS        | Sí (objeto + mapeo inverso) | No (solo tipos) |
| Acepta strings directos | No                          | Sí              |
| Treeshakeable           | No siempre                  | Sí              |
| Preferido en React      | A veces                     | Generalmente sí |

> 📌 **Cuándo usar cuál:** `enum` es perfectamente válido en proyectos TypeScript puros. En el ecosistema React, `as const` es más habitual porque el bundle queda más liviano y podés pasar strings literales directamente.

---

## 4. Intersection types: combinar con `&`

Un intersection type **fusiona dos o más tipos en uno solo** — el resultado tiene TODAS las propiedades de todos los tipos combinados.

```ts
interface ConTimestamps {
  creadoEn: Date;
  actualizadoEn: Date;
}

// ProductoCompleto tiene id, nombre, precio, stock, categoria, creadoEn, actualizadoEn
type ProductoCompleto = Producto & ConTimestamps;
```

A diferencia de `extends` (que solo funciona con interfaces), `&` funciona con cualquier tipo:

```ts
// Genérico que exige cumplir dos contratos a la vez
function guardar<T extends Producto & ConTimestamps>(item: T) {
  console.log(item.id, item.creadoEn); // TS sabe que tiene ambas propiedades
}
```

> 💡 **Resumen rápido:** `|` (union) = puede ser UNO u otro. `&` (intersection) = tiene que ser LOS DOS a la vez.

---

## 5. Tipar respuestas de API

El `fetch` devuelve `any` / `unknown`. Vos tenés que ponerle forma. Esto es el corazón de la clase.

```ts
interface Producto {
  id: number;
  nombre: string;
  precio: number;
}

// Tipás lo que el endpoint devuelve
async function getProductos(): Promise<Producto[]> {
  const res = await fetch("https://api.ejemplo.com/productos");
  if (!res.ok) throw new Error("Error al traer productos");

  // .json() devuelve `any` — le ponemos el tipo nosotros
  const data: Producto[] = await res.json();
  return data;
}
```

> ⚠️ **Cuidado honesto:** poner `: Producto[]` es una **promesa, no una garantía**. TS confía en vos; no valida en runtime que el backend realmente mande eso. Para validación real existe `zod` (lo vemos más adelante). Por ahora: tipá la frontera y sé consciente de que es un contrato, no una verdad absoluta.

### Patrón de estado de petición

Esto lo vas a repetir en todo el módulo hasta que lo reemplacemos por TanStack Query:

```ts
type EstadoPeticion<T> =
  | { status: "idle" }
  | { status: "cargando" }
  | { status: "exito"; data: T }
  | { status: "error"; error: string };
```

Es un **discriminated union**: según `status`, TS sabe exactamente qué propiedades hay. Esto conecta directo con el siguiente punto.

---

## 6. Narrowing: estrechar el tipo

"Narrowing" es cuando TS **reduce un tipo amplio a uno más específico** según el control de flujo.

```ts
function formatear(valor: string | number): string {
  if (typeof valor === "number") {
    // acá adentro TS SABE que valor es number
    return valor.toFixed(2);
  }
  // acá afuera TS SABE que valor es string
  return valor.trim();
}
```

Con el discriminated union de arriba:

```ts
function render(estado: EstadoPeticion<Producto[]>) {
  switch (estado.status) {
    case "cargando":
      return "Cargando...";
    case "error":
      return estado.error; // TS sabe que acá hay `error`
    case "exito":
      return estado.data.length; // TS sabe que acá hay `data`
    case "idle":
      return null;
  }
}
```

> 💡 Esto es lo que hace a TS valioso de verdad: el compilador te **obliga a manejar todos los casos**. Si agregás un estado nuevo al union, TS te marca todos los `switch` que te falta actualizar.

### Type predicates — narrowing personalizado

Cuando la condición de narrowing es compleja y la querés reutilizar, creás una función que actúa como **guardia de tipo**:

```ts
interface ConId {
  id: number;
}
interface ConSlug {
  slug: string;
}

// El tipo de retorno "item is ConId" le dice a TS:
// "si esta función devuelve true, entonces el parámetro es de tipo ConId"
function tieneId(item: ConId | ConSlug): item is ConId {
  return "id" in item;
}

function mostrar(item: ConId | ConSlug) {
  if (tieneId(item)) {
    console.log(item.id); // TS sabe que es ConId ✅
  } else {
    console.log(item.slug); // TS sabe que es ConSlug ✅
  }
}
```

> Usás type predicates cuando `typeof` o `instanceof` no alcanzan — por ejemplo, para distinguir dos interfaces que comparten la misma base.

---

## 7. `useRef` y `useEffect` tipados

### `useRef`

Dos usos, dos tipados distintos:

```tsx
import { useRef, useEffect } from "react";

function Ejemplo() {
  // 1. Ref a un elemento del DOM → tipo del elemento | null
  const inputRef = useRef<HTMLInputElement>(null);

  // 2. Ref como "caja" mutable que no dispara render
  const contadorRef = useRef<number>(0);

  useEffect(() => {
    inputRef.current?.focus(); // ?. porque puede ser null
  }, []);

  return <input ref={inputRef} />;
}
```

### `useEffect`

`useEffect` no necesita tipos especiales, pero TS te exige coherencia en el cleanup y las deps:

```tsx
useEffect(() => {
  const id = setInterval(() => console.log("tick"), 1000);
  return () => clearInterval(id); // cleanup tipado solo
}, []); // deps: TS + eslint-plugin-react-hooks te avisan si falta algo
```

---

## 8. Tooling: ESLint + Prettier sobre Husky/lint-staged

Esto ya lo vieron en el Módulo 2 inicial (Husky, lint-staged, conventional commits). Ahora lo conectamos **con las reglas de TypeScript** para que el código sucio **no llegue ni al commit**.

### Quién hace qué

| Herramienta                        | Responsabilidad                                               |
| ---------------------------------- | ------------------------------------------------------------- |
| **ESLint** (+ `typescript-eslint`) | Detecta errores y malas prácticas (incluye `no-explicit-any`) |
| **Prettier**                       | Formatea (comillas, comas, sangría) — no opina de lógica      |
| **Husky**                          | Dispara hooks de git (pre-commit)                             |
| **lint-staged**                    | Corre lint/format **solo en lo que está en stage** (rápido)   |
| **commitlint**                     | Valida que el mensaje sea conventional commit                 |

### El flujo que queremos

```
git commit
   │
   ├─ Husky dispara pre-commit
   │     └─ lint-staged corre sobre archivos staged:
   │           ├─ eslint --fix   (¿hay any? ¿hooks mal?)  → si falla, ABORTA
   │           └─ prettier --write (formatea)
   │
   └─ Husky dispara commit-msg
         └─ commitlint valida "feat: ..." / "fix: ..."  → si falla, ABORTA
```

### Regla estrella para este módulo

```jsonc
// .eslintrc — la regla que hace cumplir "cero any"
{
  "rules": {
    "@typescript-eslint/no-explicit-any": "error",
  },
}
```

> Con esto, **`any` no compila el commit**. La regla de "cero any" deja de depender de la buena voluntad y pasa a estar **forzada por la herramienta**. Eso es buena práctica real.

> 📦 La configuración exacta paso a paso está en el **proyecto madre** (`proyecto-ecommerce-spec/`), porque ahí es donde la vas a aplicar de verdad.

---

# 🤖 La IA como herramienta (consigna de hoy)

Para el proyecto madre vas a usar IA así:

1. Pedile que genere los **tipos a partir de un JSON** de ejemplo de la API.
2. **Revisalos a mano**: buscá el `any` escondido, el campo opcional mal puesto, el `string` que debería ser union.
3. Documentá en el PR **qué corregiste de lo que te dio la IA y por qué**.

> La IA tipa rápido pero tipa de más o de menos. Tu trabajo es ser el control de calidad, no el copista.

---

# 🛒 PROYECTO MADRE — lanzamiento

A partir de esta clase tenés un **proyecto individual** que vas a construir y arrastrar **5 semanas** (hasta el cierre del módulo). No son ejercicios sueltos: es **un producto**.

➡️ **Todo está definido en la carpeta `proyecto-ecommerce-spec/`:**

- `README.md` — qué es el producto, el stack obligatorio y cómo se evalúa.
- `tickets/` — los **tickets de la Semana 2** (lo que entregás esta semana) + el backlog de las semanas siguientes para que veas hacia dónde vas.
- `BUENAS-PRACTICAS.md` — el estándar de calidad obligatorio (estructura, tipado, commits, tooling).
- `EVALUACION.md` — la rúbrica con la que te corrigen (incluye "defendé tu código" y uso de IA).

> ❗ No te damos un repo base armado. Te damos **el qué y los criterios**. El cómo lo resolvés vos — como en un trabajo real. Eso es lo que la consultora busca.

---

## ✅ Checklist de salida de la clase

- [ ] Puedo escribir una función genérica y explicar `<T>`.
- [ ] Uso `keyof` y `typeof` para operar sobre tipos.
- [ ] Uso `Partial`, `Pick`, `Omit`, `Record`, `ReturnType`, `Required` y `Readonly` sin buscarlos.
- [ ] Sé cuándo usar `enum` y cuándo preferir `as const`.
- [ ] Sé combinar tipos con intersection (`&`).
- [ ] Sé tipar una respuesta de `fetch` y entiendo que es un contrato, no garantía.
- [ ] Entiendo narrowing, discriminated unions y type predicates.
- [ ] Sé tipar `useRef` (DOM vs caja mutable).
- [ ] Entiendo cómo ESLint + Husky fuerzan "cero any".
- [ ] Leí el spec del **proyecto madre** y sé qué entrego esta semana.

➡️ **Siguiente paso:** abrí [`EJERCICIOS.md`](./EJERCICIOS.md), después leé el spec en `proyecto-ecommerce-spec/`.
