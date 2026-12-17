# Inventario fotográfico

Revisión del 17 de diciembre de 2026. Se decodificaron los 29 WebP de `public/images/`. El inventario incluye 23 fichas de archivos fuente (184 101 380 bytes) y seis versiones web del carrusel (1 887 092 bytes).

## Archivos fuente

| ID | Categoría | Ruta pública | Dimensiones (px) | Orientación | Peso (bytes) |
| ---: | --- | --- | ---: | --- | ---: |
| 1 | Naturaleza | `/images/hero/nature.webp` | 4577 × 7546 | Vertical | 19 514 780 |
| 2 | Retratos | `/images/hero/portrait.webp` | 4008 × 5152 | Vertical | 12 395 100 |
| 3 | Fotografía urbana | `/images/hero/street.webp` | 6763 × 5413 | Horizontal | 16 921 954 |
| 4 | Productos | `/images/hero/product.webp` | 5152 × 7728 | Vertical | 20 093 284 |
| 5 | Fotografía urbana | `/images/hero/street2.webp` | 3242 × 4946 | Vertical | 1 683 028 |
| 6 | Fotografía urbana | `/images/hero/street3.webp` | 3394 × 5115 | Vertical | 1 632 320 |
| 7 | Retratos | `/images/gallery/portrait/portrait-001.webp` | 8114 × 6492 | Horizontal | 10 053 372 |
| 8 | Retratos | `/images/gallery/portrait/portrait-002.webp` | 8114 × 6492 | Horizontal | 10 442 798 |
| 9 | Retratos | `/images/gallery/portrait/portrait-003.webp` | 7728 × 5152 | Horizontal | 13 236 898 |
| 10 | Retratos | `/images/gallery/portrait/portrait-004.webp` | 4533 × 5152 | Vertical | 524 474 |
| 11 | Retratos | `/images/gallery/portrait/portrait-005.webp` | 4359 × 5152 | Vertical | 517 088 |
| 12 | Retratos | `/images/gallery/portrait/portrait-006.webp` | 5152 × 7728 | Vertical | 9 049 322 |
| 13 | Retratos | `/images/gallery/portrait/portrait-007.webp` | 7728 × 5152 | Horizontal | 7 789 072 |
| 14 | Retratos | `/images/gallery/portrait/portrait-008.webp` | 5152 × 7728 | Vertical | 6 481 218 |
| 15 | Retratos | `/images/gallery/portrait/portrait-009.webp` | 8114 × 5538 | Horizontal | 3 928 218 |
| 16 | Retratos | `/images/gallery/portrait/portrait-010.webp` | 5538 × 8114 | Vertical | 3 361 580 |
| 17 | Retratos | `/images/gallery/portrait/portrait-011.webp` | 4834 × 7080 | Vertical | 1 471 862 |
| 18 | Retratos | `/images/gallery/portrait/portrait-012.webp` | 5538 × 8114 | Vertical | 2 316 548 |
| 19 | Retratos | `/images/gallery/portrait/portrait-013.webp` | 5538 × 8114 | Vertical | 2 729 862 |
| 20 | Retratos | `/images/gallery/portrait/portrait-014.webp` | 5538 × 8114 | Vertical | 2 995 342 |
| 21 | Arquitectura | `/images/gallery/architecture/architecture-001.webp` | 6763 × 5413 | Horizontal | 9 221 886 |
| 22 | Arquitectura | `/images/gallery/architecture/architecture-002.webp` | 5616 × 8192 | Vertical | 13 601 520 |
| 23 | Fauna | `/images/gallery/wildlife/wildlife-001.webp` | 6554 × 8192 | Vertical | 14 139 854 |

## Versiones web del carrusel

| ID del original | Ruta pública | Dimensiones (px) | Orientación | Peso (bytes) |
| ---: | --- | ---: | --- | ---: |
| 1 | `/images/hero/web/nature.webp` | 1165 × 1920 | Vertical | 300 224 |
| 2 | `/images/hero/web/portrait.webp` | 1494 × 1920 | Vertical | 424 628 |
| 3 | `/images/hero/web/street.webp` | 1920 × 1537 | Horizontal | 356 400 |
| 4 | `/images/hero/web/product.webp` | 1280 × 1920 | Vertical | 432 952 |
| 5 | `/images/hero/web/street2.webp` | 1259 × 1920 | Vertical | 202 300 |
| 6 | `/images/hero/web/street3.webp` | 1274 × 1920 | Vertical | 170 588 |

## Observaciones

- La comparación por SHA-256 y por píxeles decodificados encontró hashes distintos para los archivos revisados.
- `/images/gallery/architecture/architecture-001.webp` y `/images/hero/street.webp` muestran la misma toma del teléfono público. Ambos miden 6763 × 5413 px y tienen pesos distintos. Sus registros conservan las categorías de origen.
- Los seis archivos de `/images/hero/web/` son versiones de visualización de los originales del carrusel. Se vinculan mediante la propiedad `preview`.
- `/images/gallery/portrait/portrait-003.webp` se muestra de lado tal como está guardada y carece de una etiqueta EXIF de orientación.
- Cuatro originales del carrusel contienen EXIF técnico y fecha de captura. Los 17 archivos nuevos carecen de EXIF.
- `src/assets/hero.png` es una ilustración de la plantilla de Vite. El inventario abarca los recursos fotográficos de `public/images/`.
