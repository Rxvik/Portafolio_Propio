# RUVIK MEDIA

## Organización de fotografías

- Guarda las nuevas fotos en `public/images/gallery/<categoría>/`, con nombres como `portrait-015.webp`. Usa rutas públicas como `/images/gallery/portrait/portrait-015.webp` en los datos.
- Los originales históricos del carrusel están en `public/images/hero/`. Sus versiones de visualización están en `public/images/hero/web/` y se registran en `preview` dentro de la misma ficha.
- Usa [src/data/photography.ts](src/data/photography.ts) como fuente de datos. Una ficha tiene un `id` numérico único y estable, la ruta `image`, un `alt` que describe lo visible, `category`, `width` y `height` originales en píxeles, y los indicadores `hero` y `featured`. La orientación se calcula con las dimensiones del original.
- Para cambiar la categoría, modifica `category` en la ficha. La ruta sigue apuntando al archivo existente. Para dar de alta una categoría, añade su identificador en inglés y su nombre en español a `photographyCategories`.

## Selecciones manuales

- Para añadir una foto al carrusel, usa `hero: true` y asigna un `heroOrder` que corresponda a su posición. Deja al menos una foto seleccionada. `heroSlides.ts` adapta la consulta `getHeroPhotographs()` al carrusel. Usa `preview` si ya existe una versión web. `heroCategoryLabel` conserva las etiquetas históricas del carrusel cuando difieren de la traducción del catálogo.
- Para destacar una foto, cambia `featured` a `true` y usa `featuredOrder` si quieres definir su posición. El Home consume esa selección vía `getFeaturedPhotographs()`. La ruta `/fotografia` muestra el catálogo completo y comparte el visor con las destacadas.
- Los órdenes más bajos aparecen primero. Las fotos con orden omitido se muestran después de las que tienen un orden explícito, en el orden del catálogo.

## Metadatos y verificación

- Registra `title`, `description`, `date`, `location` y `album` cuando tengas los datos. Usa `AAAA-MM-DD` para `date`. Para los EXIF, consulta el archivo original y agrega solo los campos presentes en `exif`.
- `camera` y `lens` son texto. `iso` es un número. `aperture` es el número f, por ejemplo `3.2`. `shutterSpeed` es una cadena en segundos, por ejemplo `'1/30'`. `focalLength` es un número en milímetros.
- Ejecuta `node scripts/audit-photography.mjs` con una versión de Node que importe TypeScript directamente. El script lee los WebP de `public/images/` y muestra dimensiones, peso, archivos sin registrar y duplicados exactos. También compara las dimensiones con el catálogo y detecta rutas registradas que faltan. El catálogo y los archivos se editan de forma manual.
- Después de agregar registros, ejecuta `npm run build` y `npm run lint`.
