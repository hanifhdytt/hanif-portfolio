import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X, ChevronLeft, ChevronRight, ZoomIn, ZoomOut, ExternalLink } from 'lucide-react'
import { getImage } from '../../lib/images.js'
import s from './Viewer.module.css'

const url = (p) => `${import.meta.env.BASE_URL}${p}`

// Viewer layar penuh: gambar tampil utuh, bisa di-zoom, geser/panah untuk project lain, Esc untuk menutup
export default function Viewer({ items, index, onChange, onClose }) {
  const open = index !== null
  const [zoom, setZoom] = useState(false)
  const closeRef = useRef(null)
  const trigger = useRef(null)
  const n = items.length
  const go = (d) => { setZoom(false); onChange((index + d + n) % n) }

  // kunci scroll halaman & kembalikan fokus ke kartu yang tadi diklik
  useEffect(() => {
    if (!open) return
    trigger.current = document.activeElement
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => { document.body.style.overflow = ''; trigger.current?.focus?.() }
  }, [open])

  useEffect(() => {
    if (!open) return
    const key = (e) => {
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowRight') go(1)
      else if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  })

  const p = open ? items[index] : null
  const info = p && getImage(p.img)
  const big = info ? url(info.variants[info.variants.length - 1][1]) : p && url(p.img)
  const details = p ? [['Peran', p.role], ['Objective', p.objective], ['Hasil', p.result]].filter(([, v]) => v) : []

  return (
    <AnimatePresence>
      {p && (
        <motion.div className={s.overlay} role="dialog" aria-modal="true" aria-label={p.name}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
          <div className={s.bar}>
            <div>
              <b>{p.name}</b>
              <span>{p.cat} · {index + 1} / {n}</span>
            </div>
            <div className={s.actions}>
              <button onClick={() => setZoom(!zoom)} aria-label={zoom ? 'Perkecil' : 'Perbesar'}>{zoom ? <ZoomOut size={20} /> : <ZoomIn size={20} />}</button>
              <a href={url(p.img)} target="_blank" rel="noreferrer" aria-label="Buka gambar asli di tab baru"><ExternalLink size={20} /></a>
              <button ref={closeRef} onClick={onClose} aria-label="Tutup"><X size={22} /></button>
            </div>
          </div>

          <div className={`${s.stage} ${zoom ? s.zoomed : ''}`} onClick={(e) => { if (e.target === e.currentTarget) onClose() }}>
            <motion.div className={s.figure} key={index} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.25 }}
              drag={zoom ? false : 'x'} dragConstraints={{ left: 0, right: 0 }} dragElastic={0.25}
              onDragEnd={(_, info) => { if (info.offset.x < -80) go(1); else if (info.offset.x > 80) go(-1) }}
              onTap={() => setZoom(!zoom)}>
              <img src={big} alt={p.name} draggable={false} className={zoom ? s.imgZoom : s.img} />
            </motion.div>
          </div>

          {n > 1 && (
            <>
              <button className={`${s.nav} ${s.prev}`} onClick={() => go(-1)} aria-label="Sebelumnya"><ChevronLeft size={26} /></button>
              <button className={`${s.nav} ${s.next}`} onClick={() => go(1)} aria-label="Berikutnya"><ChevronRight size={26} /></button>
            </>
          )}

          {details.length > 0 && (
            <dl className={s.details}>
              {details.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
            </dl>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
