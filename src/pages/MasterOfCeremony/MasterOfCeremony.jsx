import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import useTheme from '../../components/useTheme.js'
import Navbar from '../../components/Navbar/Navbar.jsx'
import { go } from '../../components/scrollTo.js'
import { Stagger, Heading, rise } from '../../components/Reveal.jsx'
import Img from '../../components/Img.jsx'
import s from './MasterOfCeremony.module.css'

const WA = '6285942594780' // TODO: nomor WhatsApp

const specialization = [
  ['Formal & Corporate Events', 'Seminar, gathering perusahaan, peluncuran produk.'],
  ['Campus & Educational Events', 'Wisuda, orientasi, seminar, dan acara kampus.'],
  ['Ceremonial Events', 'Pembukaan, penutupan, dan seremoni resmi.'],
  ['Entertainment & Community Events', 'Konser kecil, komunitas, dan acara hiburan.'],
  ['Semi-formal Events', 'Ulang tahun organisasi, apresiasi, dan acara santai terarah.'],
]

// TODO: ganti dengan riwayat event asli
const experience = [
  ['18 Januari 2026', 'Grand Final Duta Kampus ULBI 2025/2026', 'Campus, ULBI'],
  ['29 Mei 2026', 'Launching Beasiswa APERTI BUMN dan Talkshow with Deri Kamaludin', 'Corporate, ULBI'],
  ['22 Oktober 2026', 'Peringatan 4 Dasawarsa ISTMI', 'Corporate, Everjoy Cafe'],
]

// Foto: public/images/mc/h1.jpg, h2.jpg, h3.jpg
const highlights = [
  ['images/mc/h4.JPG', 'Grand Final Duta Kampus ULBI 2025/2026'],
  ['images/mc/h5.jpg', 'Master of Ceremony Wisuda-4 ULBI'],
  ['images/mc/h6.JPG', 'Peringatan 4 Dasawarsa ISTMI'],
]

function Figure({ src, cap, right }) {
  return (
    <motion.figure className={right ? s.right : ''} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.6 }}>
      <div className={s.frame}><Img src={src} alt={cap} /></div>
      <figcaption>{cap}</figcaption>
    </motion.figure>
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
          <a href="#booking" onClick={go('booking')} className={s.cta}>Booking MC</a>
        </div>
        <motion.div className={s.portrait} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }}>
          <Img src="images/mc/portrait.jpeg" alt="Hanif Hidayat sebagai MC" eager />
        </motion.div>
      </section>

      <section className={s.about}>
        <h2>Tentang saya sebagai MC</h2>
        {/* TODO: profil MC */}
        <Heading tag="p">Hai, Perkenalkan aku Hanif,
mahasiswa Bisnis Digital Universitas
Logistik dan Bisnis Internasional.
Perjalanan saya menjadi Public
Spekaer dimulai pada 3 Februari
2025. Selain pendidikan formal yang
sedang saya tempuh saat ini, saya
juga berperan aktif sebagai
Ambassador Of ULBI hingga saat ini.</Heading>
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
