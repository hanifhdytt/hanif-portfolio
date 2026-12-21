import manifest from '../imageManifest.json'

// Info gambar hasil optimasi (ukuran asli + daftar varian WebP), atau undefined kalau belum ada
export const getImage = (src) => manifest[src]
