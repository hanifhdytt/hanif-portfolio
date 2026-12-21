// Membuat versi WebP berbagai ukuran dari semua gambar di public/images (jpg/png),
// lalu menulis src/imageManifest.json agar website memilih ukuran yang pas untuk tiap layar.
// File asli tidak diubah. Hasil di-cache, jadi proses ulang cepat.
import fs from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const ROOT = 'public'
const DIR = path.join(ROOT, 'images')
const WIDTHS = [480, 960, 1600, 2400]
const MAX = 2400
const EXT = new Set(['.jpg', '.jpeg', '.png'])
const MANIFEST = path.join('src', 'imageManifest.json')

async function* walk(dir) {
  for (const e of await fs.readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name)
    if (e.isDirectory()) yield* walk(p)
    else yield p
  }
}

const manifest = {}
try {
  for await (const file of walk(DIR)) {
    if (!EXT.has(path.extname(file).toLowerCase())) continue
    try {
      const meta = await sharp(file).metadata()
      const swap = (meta.orientation || 1) >= 5
      const width = swap ? meta.height : meta.width
      const height = swap ? meta.width : meta.height
      const target = Math.min(width, MAX)
      const widths = [...WIDTHS.filter((w) => w < target), target]
      const base = file.slice(0, -path.extname(file).length)
      const srcStat = await fs.stat(file)
      const variants = []
      for (const w of widths) {
        const out = `${base}-${w}.webp`
        const fresh = await fs.stat(out).then((s) => s.mtimeMs >= srcStat.mtimeMs).catch(() => false)
        if (!fresh) await sharp(file).rotate().resize({ width: w, withoutEnlargement: true }).webp({ quality: 82 }).toFile(out)
        variants.push([w, path.relative(ROOT, out).split(path.sep).join('/')])
      }
      manifest[path.relative(ROOT, file).split(path.sep).join('/')] = { width, height, variants }
    } catch (err) {
      console.warn(`[images] dilewati ${file}: ${err.message}`)
    }
  }
} catch {
  /* folder public/images belum ada: manifest kosong */
}

await fs.writeFile(MANIFEST, JSON.stringify(manifest, null, 2) + '\n')
console.log(`[images] ${Object.keys(manifest).length} gambar dioptimalkan`)
