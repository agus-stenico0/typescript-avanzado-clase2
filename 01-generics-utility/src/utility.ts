// 🥋 KATA 1 — Utility types contra reloj (20 min)
//
// Derivá los 5 tipos USANDO utility types. NO reescribas las props a mano.
// `npm run typecheck` tiene que pasar y NO puede haber `any`.

// ── Tipo fuente de verdad (NO lo toques) ──
interface Producto {
  id: number;
  nombre: string;
  precio: number;
  stock: number;
  categoria: string;
}

function crearCarrito() {
  return {
    items: [] as Producto[],
    total: 0,
    cupon: null as string | null,
  };
}

// ─────────────────────────────────────────────
// TODO 1: ProductoPreview = solo id, nombre, precio   (Pick)
// type ProductoPreview = ...

// TODO 2: ProductoNuevo = todo menos id               (Omit)
// type ProductoNuevo = ...

// TODO 3: ProductoUpdate = todas las props opcionales  (Partial)
// type ProductoUpdate = ...

// TODO 4: IndiceProductos = diccionario id -> Producto (Record)
// type IndiceProductos = ...

// TODO 5: TipoCarrito = lo que devuelve crearCarrito   (ReturnType)
// type TipoCarrito = ...

// ─────────────────────────────────────────────
// Cuando los definas, descomentá estas pruebas: deben compilar.

// const preview: ProductoPreview = { id: 1, nombre: "Mouse", precio: 5000 };
// const nuevo: ProductoNuevo = { nombre: "Teclado", precio: 9000, stock: 3, categoria: "tech" };
// const update: ProductoUpdate = { precio: 8000 };
// const indice: IndiceProductos = { 1: { id: 1, nombre: "Mouse", precio: 5000, stock: 2, categoria: "tech" } };
// const carrito: TipoCarrito = { items: [], total: 0, cupon: null };

export {};
