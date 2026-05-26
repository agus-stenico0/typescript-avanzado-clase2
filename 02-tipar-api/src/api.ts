// 🥋 KATA 3 — Tipar una respuesta de API real (30 min)
//
// API: https://dummyjson.com/products
// La forma REAL del JSON está en ../RESPUESTA-EJEMPLO.json (miralo).
//
// 🪤 TRAMPA: el JSON tiene MUCHOS campos. NO los tipes todos.
//    Tipá solo lo que tu e-commerce necesita: id, title, description,
//    category, price, rating, stock, thumbnail.
//    Decidir qué NO tipar es parte de la kata.

// ─────────────────────────────────────────────
// TODO 1: interface Producto  (solo los campos que tu app usa)
// interface Producto { ... }

// TODO 2: interface RespuestaProductos  (products, total, skip, limit)
//   OJO: products es Producto[]
// interface RespuestaProductos { ... }

// TODO 3: getProductos() tipada
//   - fetch a https://dummyjson.com/products
//   - if (!res.ok) throw
//   - devuelve Promise<Producto[]>  (extraés .products de la respuesta)
// async function getProductos(): Promise<Producto[]> { ... }

// ─────────────────────────────────────────────
// TODO 4: discriminated union para el estado de la petición
// type EstadoPeticion<T> =
//   | { status: "idle" }
//   | { status: "cargando" }
//   | { status: "exito"; data: T }
//   | { status: "error"; error: string };

// TODO 5: describir(estado) — usa narrowing en un switch que cubra los 4 casos
// function describir(estado: EstadoPeticion<Producto[]>): string { ... }

// ─────────────────────────────────────────────
// Cuando termines, descomentá para probar el narrowing (no llama a la red):

// const e1: EstadoPeticion<Producto[]> = { status: "cargando" };
// const e2: EstadoPeticion<Producto[]> = { status: "error", error: "fallo" };
// console.log(describir(e1), describir(e2));

// interface Producto {
//   id: number;
//   nombre: string;
//   precio: number;
// }

// // Tipás lo que el endpoint devuelve
// async function getProductos(): Promise<Producto[]> {
//   const res = await fetch("https://api.ejemplo.com/productos");
//   if (!res.ok) throw new Error("Error al traer productos");

//   // .json() devuelve `any` — le ponemos el tipo nosotros
//   const data: Producto[] = await res.json();
//   return data;
// }

// type EstadoPeticion<T> =
//   | { status: "idle" }
//   | { status: "cargando" }
//   | { status: "exito"; data: T }
//   | { status: "error"; error: string };

// function formatear(valor: string | number): string {
//   if (typeof valor === "number") {
//     // acá adentro TS SABE que valor es number
//     return valor.toFixed(2);
//   }
//   // acá afuera TS SABE que valor es string
//   return valor.trim();
// }

// function render(estado: EstadoPeticion<Producto[]>) {
//   switch (estado.status) {
//     case "cargando":
//       return "Cargando...";
//     case "error":
//       return estado.error; // TS sabe que acá hay `error`
//     case "exito":
//       return estado.data.length; // TS sabe que acá hay `data`
//     case "idle":
//       return null;
//   }
// }

// interface ConId {
//   id: number;
// }
// interface ConSlug {
//   slug: string;
// }

// El tipo de retorno "item is ConId" le dice a TS:
// "si esta función devuelve true, entonces el parámetro es de tipo ConId"
// function tieneId(item: ConId | ConSlug): item is ConId {
//   return "id" in item;
// }

// function mostrar(item: ConId | ConSlug) {
//   if (tieneId(item)) {
//     console.log(item.id); // TS sabe que es ConId ✅
//   } else {
//     console.log(item.slug); // TS sabe que es ConSlug ✅
//   }
// }

// import { useRef, useEffect } from "react";

// function Ejemplo() {
//   // 1. Ref a un elemento del DOM → tipo del elemento | null
//   const inputRef = useRef<HTMLInputElement>(null);

//   // 2. Ref como "caja" mutable que no dispara render
//   const contadorRef = useRef<number>(0);

//   useEffect(() => {
//     inputRef.current?.focus(); // ?. porque puede ser null
//   }, []);

//   return <input ref={inputRef} />;
// }

// percio;

// useEffect(() => {
//   const id = setInterval(() => console.log("tick"), 1000);
//   return () => clearInterval(id); // cleanup tipado solo
// }, []); // deps: TS + eslint-plugin-react-hooks te avisan si falta algo

export {};
