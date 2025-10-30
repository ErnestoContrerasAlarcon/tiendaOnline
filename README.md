# Garage Gallery — starter

Proyecto inicial para Garage Gallery, una tienda e‑commerce orientada a decoración automovilística.

Stack:
- Next.js (App Router)
- TypeScript
- TailwindCSS
- Framer Motion

Qué hay en este commit:
- Configuración básica de Next.js + TypeScript
- Tailwind & PostCSS
- Componentes iniciales: `Navbar`, `Hero`, `CategoryGrid`, `ProductCard`, `Footer`, `Cart` (placeholder)
- Páginas: `app/layout.tsx`, `app/page.tsx`
- Public: placeholders de imágenes, `robots.txt` y `sitemap.xml`

Cómo arrancar:

1) Instalar dependencias

```powershell
npm install
```

2) Ejecutar en modo desarrollo

```powershell
npm run dev
```

Notas y siguientes pasos:
- Reemplaza las imágenes en `public/` por tus assets.
- Integración de carrito: elegir entre Snipcart o Ecwid.
  - Snipcart: incluye su script y usa `data-item-*` en botones de compra.
  - Ecwid: añade su script y widgets en el componente `Cart`.
- Añadir CMS (Sanity/Contentful) para gestionar productos.
- Configura variables de entorno y dominio antes de desplegar en Vercel.

Snipcart (integración demo)
--------------------------------
Si quieres probar un carrito rápido, Snipcart es sencillo de integrar:

1) Crea cuenta en https://app.snipcart.com/signup para obtener tu Public API Key.
2) En `app/layout.tsx` ya añadí el CSS/JS de Snipcart y un contenedor con `data-api-key="YOUR_SNIPCART_PUBLIC_API_KEY"` — sustituye el placeholder por tu clave pública.
3) Los botones de compra en `components/ProductCard.tsx` ya usan `class="snipcart-add-item"` y los atributos `data-item-*` necesarios (id, name, price, url, image).
4) Inicia la app (tras `npm install`) y prueba añadir productos; el botón del carrito (`components/Cart.tsx`) llama a `snipcart-checkout` para abrir el checkout.

Notas:
- En producción usa la URL absoluta en `data-item-url` y asegúrate de que el dominio está configurado en la consola de Snipcart.
- Snipcart tiene tarifas/planes; para producción revisa los términos.
