# Mini-proyecto 02 — Tipar una respuesta de API

## Setup

```bash
npm install
npm run play
```

## Tarea (Kata 3 · 30 min)

`src/api.ts` — tipá la respuesta real de `https://dummyjson.com/products`.

La forma real del JSON está en **`RESPUESTA-EJEMPLO.json`** (para que puedas
tipar sin depender de internet en clase).

🪤 **Trampa:** el JSON trae decenas de campos. Tipá **solo** lo que tu
e-commerce usa. Decidir qué NO tipar es la habilidad que se evalúa.

## Aprobado ✅

- [ ] Las interfaces reflejan la estructura real, incluida la anidación.
- [ ] La función de fetch está tipada, sin `any`, y maneja el error de red.
- [ ] Los estados de la petición son un tipo que hace imposible representar un estado inválido.
- [ ] El manejo de estados es exhaustivo: el compilador avisa si falta un caso.

Solución en `../SOLUCIONES.md` (después de intentar).
