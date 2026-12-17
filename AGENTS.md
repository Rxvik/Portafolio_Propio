# RUVIK MEDIA

## Identidad del equipo

- RUVIK MEDIA es el portafolio compartido de Rainnier Vera y Adán Martínez, dedicado a la fotografía y la producción audiovisual. Usa lenguaje colectivo en las secciones de marca. La contribución tecnológica forma parte del perfil de Rainnier.
- La ruta pública del equipo es `/sobre-nosotros`. `/sobre-mi` redirige a ella para mantener los enlaces anteriores.
- Edita los perfiles en [src/data/team.ts](src/data/team.ts). Guarda los retratos identificados en `public/images/about/`, por ejemplo `rainnier.webp` y `adan.webp`. Configura `portrait` con `src`, `width`, `height` y `alt`. Si ya existe una versión web, puedes indicar su ruta y dimensiones en `portrait.preview`.
- Agrega solo enlaces confirmados con `label` y `href` en `teamLinks` para el footer o en `links` dentro del perfil correspondiente.

## Organización de fotografías

- Guarda las nuevas fotos en `public/images/gallery/<categoría>/`, con nombres como `portrait-015.webp`. Usa rutas públicas como `/images/gallery/portrait/portrait-015.webp` en los datos.
- Los originales históricos del carrusel están en `public/images/hero/`. Sus versiones de visualización están en `public/images/hero/web/` y se registran en `preview` dentro de la misma ficha.
- Usa [src/data/photography.ts](src/data/photography.ts) como fuente de datos. Una ficha tiene un `id` numérico único y estable, la ruta `image`, un `alt` que describe lo visible, `category`, `width` y `height` originales en píxeles, y los indicadores `hero` y `featured`. La orientación se calcula con las dimensiones del original.
- Registra las fotografías del portafolio en el catálogo. Configura las portadas o retratos de uso personal en los datos de la sección que los utiliza.
- Para cambiar la categoría, modifica `category` en la ficha. La ruta sigue apuntando al archivo existente. Para dar de alta una categoría, añade su identificador en inglés y su nombre en español a `photographyCategories`.

## Selecciones manuales

- Para añadir una foto al carrusel, usa `hero: true` y asigna un `heroOrder` que corresponda a su posición. Deja al menos una foto seleccionada. `heroSlides.ts` adapta la consulta `getHeroPhotographs()` al carrusel. Usa `preview` si ya existe una versión web. `heroCategoryLabel` conserva las etiquetas históricas del carrusel cuando difieren de la traducción del catálogo.
- Para destacar una foto, cambia `featured` a `true` y usa `featuredOrder` si quieres definir su posición. El Home consume esa selección vía `getFeaturedPhotographs()`. La ruta `/fotografia` muestra las fotografías únicas del catálogo y comparte el visor con las destacadas.
- Los órdenes más bajos aparecen primero. Las fotos con orden omitido se muestran después de las que tienen un orden explícito, en el orden del catálogo.

## Galería, álbumes y enlaces

- Cuando dos fichas sean la misma toma en archivos distintos, usa `duplicateOf` con el `id` de la ficha original. La galería muestra una sola fotografía y permite encontrarla en las categorías de ambas fichas. Las fichas con la misma ruta `image` también se agrupan.
- Para publicar un álbum real, asigna el mismo nombre en `album` a las fotos de esa sesión. El filtro de álbumes aparece cuando existe al menos uno. `/fotografia?album=Nombre%20del%20álbum` abre esa selección.
- Usa **Copiar enlace** en el visor o comparte `/fotografia?foto=portrait-004`. El identificador público viene de `slug` o del nombre del archivo sin extensión. Usa un `slug` único y conserva su valor si cambia la ruta del archivo. También se acepta el `id` numérico y se usa como alternativa cuando coinciden dos nombres.
- Añade `categoria` para compartir una selección, por ejemplo `/fotografia?categoria=portrait&foto=portrait-004`. Las flechas recorren las fotos del filtro activo. El historial vuelve a la galería al retroceder desde un visor abierto en ella. Al cerrar un enlace directo se conserva el filtro compatible.
- Con el zoom al 100 %, un deslizamiento horizontal cambia de foto. Los botones de zoom permiten ampliar en pantallas táctiles. Cuando la imagen está ampliada, un dedo la desplaza. Usa las flechas también para desplazarla si tiene el foco.

## Metadatos y verificación

- Registra `title`, `description`, `date`, `location` y `album` cuando tengas los datos. Usa `AAAA-MM-DD` para `date`. Para los EXIF, consulta el archivo original y agrega solo los campos presentes en `exif`.
- Para acreditar una autoría confirmada, agrega `authorId: 'rainnier'` o `authorId: 'adan'` a la ficha de `photography.ts`. El visor muestra el nombre del integrante en Información.
- `camera` y `lens` son texto. `iso` es un número. `aperture` es el número f, por ejemplo `3.2`. `shutterSpeed` es una cadena en segundos, por ejemplo `'1/30'`. `focalLength` es un número en milímetros.
- Ejecuta `node scripts/audit-photography.mjs` con una versión de Node que importe TypeScript directamente. El script lee los WebP de `public/images/` y muestra dimensiones, peso, archivos sin registrar y duplicados exactos. Compara las dimensiones con el catálogo y los retratos del equipo, y detecta rutas registradas que faltan. Los datos y los archivos se editan de forma manual.
- Después de agregar registros, ejecuta `npm run build` y `npm run lint`.
