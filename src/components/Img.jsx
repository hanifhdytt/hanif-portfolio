// Gambar dengan placeholder: kalau file belum ada, area tetap tampil sebagai blok polos
export default function Img({ src, alt, className }) {
  return (
    <img
      className={className}
      src={`${import.meta.env.BASE_URL}${src}`}
      alt={alt}
      loading="lazy"
      onError={(e) => (e.currentTarget.style.opacity = 0)}
    />
  )
}
