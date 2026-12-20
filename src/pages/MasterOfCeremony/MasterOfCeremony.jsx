import { useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import useTheme from '../../components/useTheme.js'
import Navbar from '../../components/Navbar/Navbar.jsx'
import { go } from '../../components/scrollTo.js'
import { Stagger, Heading, rise } from '../../components/Reveal.jsx'
import Magnetic from '../../components/Magnetic.jsx'
import Img from '../../components/Img.jsx'
import s from './MasterOfCeremony.module.css'

const WA = '62XXXXXXXXXX' // TODO: nomor WhatsApp

const specialization = [
  ['Formal & Corporate Events', 'Seminar, gathering perusahaan, peluncuran produk.'],
  ['Campus & Educational Events', 'Wisuda, orientasi, seminar, dan acara kampus.'],
  ['Ceremonial Events', 'Pembukaan, penutupan, dan seremoni resmi.'],
  ['Entertainment & Community Events', 'Konser kecil, komunitas, dan acara hiburan.'],
  ['Semi-formal Events', 'Ulang tahun organisasi, apresiasi, dan acara santai terarah.'],
]

// TODO: ganti dengan riwayat event asli
const experience = [
  ['2024', 'Isi nama event', 'Isi jenis acara dan lokasi'],
  ['2023', 'Isi nama event', 'Isi jenis acara dan lokasi'],
  ['2022', 'Isi nama event', 'Isi jenis acara dan lokasi'],
]

// Foto: public/images/mc/h1.jpg, h2.jpg, h3.jpg
const highlights = [
  ['images/mc/h1.jpg', 'Isi nama event'],
  ['images/mc/h2.jpg', 'Isi nama event'],
  ['images/mc/h3.jpg', 'Isi nama event'],
]

function Figure({ src, cap, right }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-9%', '9%'])
  return (
    <figure ref={ref} className={right ? s.right : ''}>
      <motion.div className={s.frame} initial={{ clipPath: 'inset(0 0 100% 0)' }} whileInView={{ clipPath: 'inset(0 0 0% 0)' }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1] }}>
        <motion.div className={s.parallax} style={{ y, scale: 1.2 }}><Img src={src} alt={cap} /></motion.div>
      </motion.div>
      <figcaption>{cap}</figcaption>
    </figure>
  )
}

const inView = { initial: { opacity: 0 }, whileInView: { opacity: 1 }, viewport: { once: true, margin: '-60px' }, transition: { duration: 0.9 } }

export default function MasterOfCeremony() {
  useTheme('#F7F5F0', '#292824')
  const [f, setF] = useState({ name: '', event: '', date: '', place: '' })
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const send = (e) => {
    e.preventDefault()
    const text = `Halo Hanif, saya ingin booking MC.\nNama: ${f.name}\nAcara: ${f.event}\nTanggal: ${f.date}\nLokasi: ${f.place}`
    window.open(`https://wa.me/${WA}?text=${encodeURIComponent(text)}`, '_blank', 'noreferrer')
  }

  return (
    <div className={s.page}>
      <Navbar variant="elegant" sections={[['Experience', 'experience'], ['Highlights', 'highlights'], ['Booking', 'booking']]} />

      <section className={s.hero}>
        <div>
          <motion.h1 initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
            Master of Ceremony
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .5, duration: 1 }}>
            Event hosting, public speaking, dan komunikasi profesional. Acara berjalan tertib, hangat, dan tepat waktu.
          </motion.p>
          <Magnetic><a href="#booking" onClick={go('booking')} className={s.cta}>Booking MC</a></Magnetic>
        </div>
        <motion.div className={s.portrait} initial={{ clipPath: 'inset(0 0 100% 0)' }} animate={{ clipPath: 'inset(0 0 0% 0)' }} transition={{ duration: 1.3, delay: 0.2, ease: [0.76, 0, 0.24, 1] }}>
          <motion.div className={s.parallax} initial={{ scale: 1.25 }} animate={{ scale: 1 }} transition={{ duration: 1.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}>
            <Img src="images/mc/portrait.jpg" alt="Hanif Hidayat sebagai MC" />
          </motion.div>
        </motion.div>
      </section>

      <section className={s.about}>
        <h2>Tentang saya sebagai MC</h2>
        {/* TODO: profil MC */}
        <Heading tag="p">Isi profil MC: gaya membawakan acara, pengalaman, dan nilai yang dibawa ke setiap acara.</Heading>
      </section>

      <section id="experience" className={s.list}>
        <h2>Experience</h2>
        <Stagger tag="ul" gap={0.15}>
          {experience.map(([y, t, d]) => (
            <motion.li variants={rise} key={t}><span>{y}</span><span><b>{t}</b><br />{d}</span></motion.li>
          ))}
        </Stagger>
      </section>

      <section id="highlights" className={s.highlights}>
        <h2>Event highlights</h2>
        {highlights.map(([src, cap], i) => <Figure key={src} src={src} cap={cap} right={i % 2} />)}
      </section>

      <section className={s.list}>
        <h2>Specialization</h2>
        <Stagger tag="ul" gap={0.1}>
          {specialization.map(([t, d]) => (
            <motion.li variants={rise} key={t}><span><b>{t}</b></span><span>{d}</span></motion.li>
          ))}
        </Stagger>
      </section>

      <section className={s.testi}>
        <h2>Testimonials</h2>
        {/* TODO: tampilkan testimoni setelah terkumpul */}
        <p>Testimoni dari penyelenggara acara akan ditampilkan di sini.</p>
      </section>

      <section id="booking" className={s.booking}>
        <h2>Booking</h2>
        <p>Isi detail acara, lalu kirim lewat WhatsApp. Hanif akan membalas langsung.</p>
        <form onSubmit={send}>
          <label>Nama<input required value={f.name} onChange={set('name')} /></label>
          <label>Jenis acara<input required value={f.event} onChange={set('event')} /></label>
          <label>Tanggal<input type="date" required value={f.date} onChange={set('date')} /></label>
          <label>Lokasi<input required value={f.place} onChange={set('place')} /></label>
          <button type="submit" className={s.cta}><MessageCircle size={18} /> Kirim lewat WhatsApp</button>
        </form>
        <Link to="/creative" className={s.switch}>Lihat portfolio Creative &amp; Digital</Link>
      </section>
    </div>
  )
}
