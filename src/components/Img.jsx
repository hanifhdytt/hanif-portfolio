import { getImage } from '../lib/images.js'

const base = import.meta.env.BASE_URL

// Gambar responsif: browser memilih ukuran WebP yang pas dengan lebar layar (srcset),
// lebar/tinggi asli ikut dipasang agar halaman tidak "melompat" saat gambar muncul.
// Kalau gambar belum dioptimalkan atau file belum ada, tetap aman (area tampil polos).
export default function Img({ src, alt, className, eager, sizes = '(max-width: 820px) 100vw, 60vw' }) {
  const info = getImage(src)
  const common = {
    className,
    alt,
    loading: eager ? 'eager' : 'lazy',
    decoding: 'async',
    fetchpriority: eager ? 'high' : undefined,
    onError: (e) => { e.currentTarget.style.opacity = 0 },
  }
  if (!info) return <img src={base + src} {...common} />
  const srcSet = info.variants.map(([w, f]) => `${base}${f} ${w}w`).join(', ')
  return (
    <picture style={{ display: 'contents' }}>
      <source type="image/webp" srcSet={srcSet} sizes={sizes} />
      <img src={base + src} width={info.width} height={info.height} {...common} />
    </picture>
  )
}
