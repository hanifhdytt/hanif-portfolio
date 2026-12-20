// Gambar dengan placeholder: kalau file belum ada, area tetap tampil sebagai blok polos
export default function Img({ src, alt, className, eager }) {
  return (
    <img
      className={className}
      src={`${import.meta.env.BASE_URL}${src}`}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      onError={(e) => (e.currentTarget.style.opacity = 0)}
    />
  )
}
