# Adeje Shooters Club — Web Oficial Multilingüe

Sitio web deportivo orientado a **captación de socios** y promoción de **Extreme Adeje Shooters**, desarrollado con **Astro 5 + Tailwind CSS 4** y soporte nativo en **5 idiomas**:

- Español (`/es/`)
- English (`/en/`)
- Nederlands (`/nl/`)
- Deutsch (`/de/`)
- Русский (`/ru/`)

## Comandos principales

```bash
npm install
npm run dev      # Servidor de desarrollo local (http://localhost:4321)
npm run build    # Genera la web estática en dist/
npm run preview  # Previsualiza el build de producción
```

## Cómo actualizar contenidos fácilmente

- **Datos del club, ediciones de Extreme Adeje Shooters, patrocinadores y galería:** editar `src/data/club.ts`.
- **Textos y traducciones (5 idiomas):** editar `src/i18n/es.ts`, `en.ts`, `nl.ts`, `de.ts` y `ru.ts`.
- **Fotografías reales del club:** sustituir o añadir imágenes en `public/images/gallery/` (formato `.webp`, `.jpg` o `.png`) y actualizar las rutas en `GALLERY_ITEMS` dentro de `src/data/club.ts`.
- **Logotipo oficial:** reemplazar `public/images/logo-adeje-shooters.svg` por el archivo vectorial/PNG original si se desea.
- **Envío de formularios sin cliente de correo (opcional):** configurar un endpoint gratuito (Formspree, Web3Forms o Cloudflare Worker) en `CLUB_INFO.formEndpoint` dentro de `src/data/club.ts`. Mientras esté vacío, el formulario prepara automáticamente un correo dirigido a `adejeshootersclub@gmail.com`.

## Despliegue recomendado

Compatible al 100 % con **Cloudflare Pages**, **Vercel**, **Netlify** o cualquier hosting estático (subiendo el contenido de `dist/`). Actualizar el campo `site` en `astro.config.mjs` al dominio final antes de publicar en producción.
