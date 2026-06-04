# Catálogo Web — Marca de Cuidado Personal

## Stack Tecnológico

| Componente | Elección | Por qué |
|---|---|---|
| Framework | **Astro 5** | Static Site Generator, genera HTML plano, SEO impecable |
| CSS | **Tailwind 4** | Rápido de maquetear, utilitario |
| Datos de productos | **Archivos .md** (uno por producto) | Se editan en GitHub sin tocar código |
| Interactividad | **Vanilla JS** | Filtros, búsqueda, sin overhead de frameworks |
| Imágenes | **Optimizadas por Astro** (WebP, lazy loading) | Almacenadas en el repo |

## Estructura del Sitio

```
/src/pages/
  index.astro              → Portada con productos destacados
  /productos/
    index.astro            → Grid de todos los productos (con filtros)
    [slug].astro           → Página individual de cada producto
  /categorias/
    index.astro            → Lista de categorías
    [categoria].astro      → Productos filtrados por categoría
  /contacto.astro          → Formulario de contacto
  /404.astro               → Página de error
/src/content/productos/
  jabon-artesanal.md       → Cada producto = un archivo .md
  crema-humectante.md
  ...
```

## Formato de Producto (.md)

```yaml
---
title: "Jabón Artesanal de Avena"
categoria: "Jabones"
precio: "$120"
imagen: "/images/jabon-avena.jpg"
descripcion_corta: "Hidrata y exfolia suavemente"
tags: ["vegano", "natural", "sin perfume"]
ingredientes: "Avena coloidal, glicerina vegetal, aceite de coco"
destacado: true
---
Descripción larga aquí...
```

## Deploy & Hosting

| Aspecto | Detalle |
|---|---|
| **Código fuente** | GitHub (repo privado, gratis) |
| **Hosting** | Cloudflare Pages (gratis, CDN global) |
| **URL** | `nombre-marca.pages.dev` (gratis) o dominio propio después |
| **Imágenes** | En el repo (~50 fotos a ~200KB = ~10MB, sin problema) |
| **Deploy** | Automático con cada `git push` |
| **Builds gratis** | 500/mes (sobran ~490) |

## Lo que NO se necesita

- Servidor / VPS / Docker / tunnels
- Pagos mensuales (excepto dominio si se compra)
- Mantenimiento de infraestructura
- SSL renewal, firewalls, updates del SO
- Preocuparse por cortes de luz/internet

## Lo que SÍ se necesita

1. Cuenta de **Cloudflare** (gratis)
2. Cuenta de **GitHub** (gratis)
3. Nombre de la marca (para URL y diseño)
4. Fotos de los productos
5. Datos de cada producto (nombre, descripción, precio, categoría)

## Flujo de trabajo

1. Yo construyo el sitio (Astro + Tailwind)
2. Se sube a GitHub
3. Se conecta a Cloudflare Pages
4. Para agregar/editar productos solo se modifica el .md correspondiente en GitHub
5. Cloudflare hace deploy automático

## Posibles extensiones futuras

- Dominio propio (.com.mx)
- Blog / tips de cuidado personal
- Formulario de contacto con backend (Cloudflare Workers, gratis)
- Catálogo descargable en PDF
- Integración con redes sociales
- Migración a e-commerce (Mercado Pago, Shopify)
