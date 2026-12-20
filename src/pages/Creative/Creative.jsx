import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight, MessageCircle, Maximize2 } from 'lucide-react'
import useTheme from '../../components/useTheme.js'
import Navbar from '../../components/Navbar/Navbar.jsx'
import { Stagger, Heading, rise } from '../../components/Reveal.jsx'
import Img from '../../components/Img.jsx'
import Viewer from './Viewer.jsx'
import s from './Creative.module.css'
import v from './Viewer.module.css'

const WA = '6285942594780' // TODO: nomor WhatsApp
const wa = `https://wa.me/${WA}?text=${encodeURIComponent('Halo Hanif, saya ingin diskusi project kreatif.')}`

const services = [
  ['Social Media Design', 'Feed, carousel, dan konten yang konsisten dengan brand.'],
  ['Branding & Visual Identity', 'Logo, warna, tipografi, dan panduan pemakaiannya.'],
  ['Presentation Design', 'Slide yang membuat data dan cerita mudah diikuti.'],
  ['Digital Campaign', 'Kampanye dari konsep sampai materi yang tayang.'],
  ['Social Media Management', 'Perencanaan, jadwal, dan evaluasi konten.'],
  ['Digital Marketing Strategy', 'Strategi berbasis tujuan dan data performa.'],
]

// Gambar: public/images/creative/<file>
// Opsional per project: role, objective, result -> otomatis tampil di viewer kalau diisi
const projects = [
  { name: 'Promotion Pamflet UNDIP', cat: 'Branding & Visual Identity', img: 'images/creative/p4.png', size: 'big' },
  { name: 'Campaign KNA PT KAI', cat: 'Social Media Design', img: 'images/creative/p5.png', size: 'tall' },
  { name: 'Bintang Gemilang', cat: 'Thumbnail Music Video', img: 'images/creative/p6.png', size: 'wide' },
  { name: 'Campaign Duta Kampus ULBI ', cat: 'Digital Campaign', img: 'images/creative/p7.png', size: 'tall' },
  { name: 'Design Logo Open Recruitment', cat: 'Logo Design', img: 'images/creative/p8.png', size: 'big' },
]

const experience = [
  ['Februari 2024 – Februari 2025 ', 'Multimedia / Duta Kampus ULBI', 'Selama satu tahun penuh meningkatkan image organisasi melalui design feeds Instagram'],
  ['September 2025 – Januari 2026 ', 'Koordinator Multimedia / Duta Kampus ULBI', 'Dipercaya dalam menyusun, membuat, dan mengimplementasikan konsep dalam acara Grand Final Duta Kampus ULBI'],
  ['Agustus 2026 - Oktober 2026', 'Digital Marketing / PT Kereta Api Indonesia (Persero)', 'Periode magang di PT KAI sebagai Digital Marketing, membuat konten dan strategi digital marketing untuk meningkatkan awareness dan engagement'],
]

export default function Creative() {
  useTheme('#101010', '#f4f4f4')
  const [active, setActive] = useState(null)
  return (
    <div className={s.page}>
      <Navbar variant="dark" sections={[['Services', 'services'], ['Works', 'works'], ['Case study', 'case'], ['Contact', 'contact']]} />

      <section className={s.hero}>
        <h1>
          {['Design that', 'makes ideas land.'].map((l, i) => (
            <span className={s.mask} key={l}>
              <motion.span initial={{ y: '105%' }} animate={{ y: 0 }} transition={{ duration: 0.8, delay: 0.1 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}>{l}</motion.span>
            </span>
          ))}
        </h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6, duration: 0.6 }}>
          Creative design, digital marketing, dan visual communication oleh Hanif Hidayat.
        </motion.p>
      </section>

      <section className={s.about}>
        <Heading tag="p">Hai, Perkenalkan aku Hanif, mahasiswa
Bisnis Digital Universitas Logistik dan
Bisnis Internasional. Saya memiliki minat
terhadap Visual Design, Video Editing,
Typography, serta aktif dalam organisasi
kemahasiswaan</Heading>
      </section>

      <section id="services" className={s.services}>
        <Heading>Services</Heading>
        <Stagger tag="ul">
          {services.map(([t, d]) => (
            <motion.li key={t} variants={rise}><h3>{t}</h3><p>{d}</p></motion.li>
          ))}
        </Stagger>
      </section>

      <section id="works" className={s.works}>
        <Heading>Selected works</Heading>
        <Stagger className={s.grid}>
          {projects.map((p, i) => (
            <motion.button type="button" variants={rise} key={p.name} className={`${s.card} ${s[p.size]} ${v.trigger}`} onClick={() => setActive(i)} aria-label={`Lihat ${p.name} lebih besar`}>
              <Img src={p.img} alt={p.name} className={s.cardImg} />
              <span className={v.hint} aria-hidden><Maximize2 size={16} /></span>
              <div className={s.cardTitle}><span>{p.name}</span><span>{p.cat}</span></div>
            </motion.button>
          ))}
        </Stagger>
      </section>


      <section className={s.exp}>
        <h2>Experience</h2>
        <ul>
          {experience.map(([y, t, d]) => (
            <li key={t}><span>{y}</span><span><b>{t}</b><br />{d}</span></li>
          ))}
        </ul>
      </section>

      <section id="contact" className={s.contact}>
        <h2>Have a project in mind?</h2>
        <a href={wa} target="_blank" rel="noreferrer" className={s.cta}><MessageCircle size={18} /> Chat via WhatsApp <ArrowUpRight size={18} /></a>
        <Link to="/mc" className={s.switch}>Lihat portfolio Master of Ceremony</Link>
      </section>

      <Viewer items={projects} index={active} onChange={setActive} onClose={() => setActive(null)} />
    </div>
  )
}
