# DUI Sports — Site

Sitio one-pager para **DUI Sports**, boutique de streetwear / gymwear con envíos a CDMX y Puebla.

## Stack
- **Next.js 16** (App Router, Turbopack)
- **TypeScript** strict
- **Tailwind CSS v4** (`@theme` tokens)
- **motion v12** (`motion/react`)
- **Zustand** (carrito persistido a `localStorage`)
- **next/font** — Anton (display) + Inter (body)
- **Vercel Analytics**

## Catálogo
17 productos en 5 categorías:

| Categoría | Cantidad | Precio |
|---|---|---|
| Playeras | 9 | $300 |
| Pants | 3 | $400 |
| Shorts | 2 | $350 |
| Hoodies | 2 | $500 |
| Compresión | 1 | $400 |

## Conversión
El carrito arma un mensaje prellenado a **WhatsApp +52 777 460 8675** en el checkout. No hay pasarela de pago — todo va por DM.

## Desarrollo local

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build de producción
npm run lint
```

## Deploy
Auto-deploy en Vercel al hacer push a `main`.
