// 🥋 KATA 2 — Función genérica reutilizable (25 min)
//
// Implementá `agruparPor`: agrupa un array de objetos por una de sus claves.
// Tiene que ser GENÉRICA y RESTRINGIDA (la clave debe existir en el objeto).
//
// Firma objetivo:
//   function agruparPor<T, K extends keyof T>(items: T[], clave: K): Record<string, T[]>

// TODO: implementá la función acá
// function agruparPor...

// ─────────────────────────────────────────────
// Cuando la implementes, descomentá: debe compilar y funcionar.

// const productos = [
//   { nombre: "Mouse", categoria: "tech" },
//   { nombre: "Teclado", categoria: "tech" },
//   { nombre: "Silla", categoria: "hogar" },
// ];
//
// const agrupado = agruparPor(productos, "categoria");
// console.log(agrupado);
// // { tech: [Mouse, Teclado], hogar: [Silla] }
//
// // Esto DEBE dar error de tipo (clave inexistente) — probalo:
// // agruparPor(productos, "precio");

// function primero(lista: any[]): any {
//   return lista[0];
// }

// function primero<T>(lista: T[]): T {
//   return lista[0];
// }

// function getById<T extends { id: number }>(
//   items: T[],
//   id: number,
// ): T | undefined {
//   return items.find((item) => item.id === id);
// }

// getById([{ id: 1, nombre: "Ada" }], 1); // ✅
// getById([{ id: 3, nombre: "sin id" }, { nombre: "sin id" }], 1); // ❌ no tiene `id`

// interface Producto {
//   id: number;
//   nombre: string;
//   precio: number;
//   stock: number;
// }

// // keyof: devuelve las claves del tipo como union literal
// type ClavesProducto = keyof Producto; // "id" | "nombre" | "precio" | "stock"

// Se usa para restringir genéricos (esto es lo que hace la Kata 2):
// function obtenerValor<T, K extends keyof T>(obj: T, clave: K): T[K] {
//   return obj[clave];
// }

// const p = {
//   id: 1,
//   nombre: "Mouse",
//   precio: 5000,
//   stock: 2,
//   address: "Calle Falsa 123",
// };
// obtenerValor(p, "address"); // devuelve string ✅
// obtenerValor(p, "tipo");

// typeof: infiere el tipo de un valor en tiempo de compilación
// const config = { entorno: "prod", version: 3 };
// type Config = typeof config; // { entorno: string; version: number }

// interface Producto {
//   id: number;
//   nombre: string;
//   precio: number;
//   stock: number;
//   categoria: string;
// }

// Para updates: solo mando lo que cambia
// function actualizarProducto(id: number, cambios: Partial<Producto>) {
//   /* ... */
// }

// actualizarProducto(1, { precio: 9999 }); // ✅ no hace falta mandar todo

// type ProductoPreview = Pick<Producto, "id" | "nombre" | "precio">;
// { id: number; nombre: string; precio: number }  — sin stock

// type ProductoNuevo = Omit<Producto, "id">;
// todo menos id (porque el id lo genera el backend al crear)

// function actualizarProducto(id: number, cambios: ProductoNuevo) {
//   /* ... */
// }

// actualizarProducto(1, { precio: 9999, nombre: "Nuevo nombre", stock: 5 }); // ✅ no hace falta mandar todo

// type StockPorCategoria = Record<string, string | number>;
// const stock: StockPorCategoria = { electro: 12, hogar: 5 };

// function crearCarrito() {
//   return { items: [] as Producto[], total: 0 };
// }

// type Carrito = ReturnType<typeof crearCarrito>;
// { items: Producto[]; total: number }

// interface ConfigUI {
//   tema?: string;
//   idioma?: string;
//   timeout?: number;
// }

// type ConfigCompleta = Required<ConfigUI>;
// // { tema: string; idioma: string; timeout: number }

// function inicializar(config: ConfigCompleta) {
//   /* ... */
// }
// inicializar({ tema: "oscuro", idioma: "es", timeout: 3000 }); // ✅
// inicializar({ tema: "oscuro" }); // ❌ faltan idioma y timeout

// type ProductoInmutable = Readonly<Producto>;

// const prod: ProductoInmutable = {
//   id: 1,
//   nombre: "Mouse",
//   precio: 5000,
//   stock: 2,
//   categoria: "tech",
// };

// prod.precio = 9000; // ❌ Error: no se puede asignar a una propiedad de solo lectura

// enum EstadoPedido {
//   Pendiente = "pendiente",
//   Pagado = "pagado",
//   Enviado = "enviado",
//   Entregado = "entregado",
// }

// function procesarPedido(estado: EstadoPedido) {
//   if (estado === EstadoPedido.Pagado) {
//     /* lógica de pago */
//   }
// }

// procesarPedido(EstadoPedido.Pagado)
// procesarPedido("pagado"); // ❌ Error: no se puede asignar un string literal a un enum

// const ESTADO_PEDIDO = {
//   Pendiente: "pendiente",
//   Pagado: "pagado",
//   Enviado: "enviado",
//   Entregado: "entregado",
// } as const;

// Extraés el tipo de los valores con typeof + keyof:
// ESTADO_PEDIDO["Pendiente"]
// type EstadoPedido = (typeof ESTADO_PEDIDO)[keyof typeof ESTADO_PEDIDO];
// "pendiente" | "pagado" | "enviado" | "entregado"

// function procesarPedido(estado: EstadoPedido) {
//   /* ... */
// }

// procesarPedido(ESTADO_PEDIDO.Pagado); // ✅
// procesarPedido("pagado"); // ✅ acepta el string literal directamente
// procesarPedido("cancelado"); // ❌

// interface Producto {
//   id: number;
//   nombre: string;
//   precio: number;
//   stock: number;
//   categoria: string;
// }

// interface ConTimestamps {
//   creadoEn: Date;
//   actualizadoEn: Date;
// }

// // ProductoCompleto tiene id, nombre, precio, stock, categoria, creadoEn, actualizadoEn
// type ProductoCompleto = Producto & ConTimestamps;

// // ProductoCompleto {
// //   id: number;
// //   nombre: string;
// //   precio: number;
// //   stock: number;
// //   categoria: string;
// //   creadoEn: Date;
// //   actualizadoEn: Date;
// // }

// // Genérico que exige cumplir dos contratos a la vez
// function guardar<T extends Producto & ConTimestamps>(item: T) {
//   console.log(item.id, item.creadoEn); // TS sabe que tiene ambas propiedades
// }

export {};
