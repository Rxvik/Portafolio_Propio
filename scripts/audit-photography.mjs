import { createHash } from 'node:crypto'
import { readFile, readdir } from 'node:fs/promises'
import { join, relative, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import { getPhotographs } from '../src/data/photography.ts'
import { teamMembers } from '../src/data/team.ts'

const publicDirectory = fileURLToPath(new URL('../public/', import.meta.url))
const included = path => path.startsWith('/images/') && path.toLowerCase().endsWith('.webp')

function readWebpDimensions(data, path) {
  if (data.length >= 25 && data.toString('ascii', 0, 4) === 'RIFF' && data.toString('ascii', 8, 12) === 'WEBP') {
    const format = data.toString('ascii', 12, 16)

    if (format === 'VP8X' && data.length >= 30) {
      return { width: data.readUIntLE(24, 3) + 1, height: data.readUIntLE(27, 3) + 1 }
    }

    if (format === 'VP8 ' && data.length >= 30 && data.readUIntBE(23, 3) === 0x9d012a) {
      return { width: data.readUInt16LE(26) & 0x3fff, height: data.readUInt16LE(28) & 0x3fff }
    }

    if (format === 'VP8L' && data[20] === 0x2f) {
      const dimensions = data.readUInt32LE(21)
      return { width: (dimensions & 0x3fff) + 1, height: ((dimensions >>> 14) & 0x3fff) + 1 }
    }
  }

  throw new Error(`Encabezado WebP no válido: ${path}`)
}

const assets = new Map()
for (const photo of getPhotographs()) {
  if (included(photo.image)) assets.set(photo.image, photo)
  if (photo.preview && included(photo.preview.image)) assets.set(photo.preview.image, photo.preview)
}
for (const { portrait } of teamMembers) {
  if (portrait && included(portrait.src)) assets.set(portrait.src, portrait)
  if (portrait?.preview && included(portrait.preview.src)) assets.set(portrait.preview.src, portrait.preview)
}

const items = await readdir(join(publicDirectory, 'images'), { recursive: true, withFileTypes: true })
const paths = items
  .filter(item => item.isFile())
  .map(item => '/' + relative(publicDirectory, join(item.parentPath, item.name)).split(sep).join('/'))
  .filter(included)
  .sort()

const checksums = new Map()
const inventory = []

for (const path of paths) {
  const data = await readFile(join(publicDirectory, path.slice(1)))
  const { width, height } = readWebpDimensions(data, path)
  const asset = assets.get(path)
  const matches = asset?.width === width && asset?.height === height
  const status = !asset ? 'sin registrar' : matches ? 'registrado' : 'dimensiones distintas'
  if (asset && !matches) process.exitCode = 1

  inventory.push({ archivo: path, ancho: width, alto: height, bytes: data.length, estado: status })

  const checksum = createHash('sha256').update(data).digest('hex')
  if (!checksums.has(checksum)) checksums.set(checksum, [])
  checksums.get(checksum).push(path)
}

console.table(inventory)

const present = new Set(paths)
const missing = [...assets.keys()].filter(path => !present.has(path))
if (missing.length > 0) {
  console.error('Archivos registrados que faltan:', missing)
  process.exitCode = 1
}

const duplicates = [...checksums.values()].filter(group => group.length > 1)
console.log(duplicates.length ? 'Archivos idénticos por SHA-256:' : 'No se encontraron archivos idénticos por SHA-256.')
for (const group of duplicates) console.log(group.join(' / '))
