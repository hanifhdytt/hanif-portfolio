import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight, MessageCircle } from 'lucide-react'
import useTheme from '../../components/useTheme.js'
import Navbar from '../../components/Navbar/Navbar.jsx'
import { Stagger, Heading, rise } from '../../components/Reveal.jsx'
import Magnetic from '../../components/Magnetic.jsx'
import Img from '../../components/Img.jsx'
import s from './Creative.module.css'

const WA = '62XXXXXXXXXX' // TODO: nomor WhatsApp
const wa = `https://wa.me/${WA}?text=${encodeURIComponent('Halo Hanif, saya ingin diskusi project kreatif.')}`

const services = [
  ['Social Media Design', 'Feed, carousel, dan konten yang konsisten dengan brand.'],
  ['Branding & Visual Identity', 'Logo, warna, tipografi, dan panduan pemakaiannya.'],
  ['Presentation Design', 'Slide yang membuat data dan cerita mudah diikuti.'],
  ['Digital Campaign', 'Kampanye dari konsep sampai materi yang tayang.'],
  ['Social Media Management', 'Perencanaan, jadwal, dan evaluasi konten.'],
  ['Digital Marketing Strategy', 'Strategi berbasis tujuan dan data performa.'],
]

// TODO: ganti dengan project asli. Gambar: public/images/creative/<file>
const projects = [
  { name: 'Nama Project 1', cat: 'Branding & Visual Identity', role: 'Isi peran Hanif', objective: 'Isi tujuan project', result: 'Isi hasil (jika ada)', img: 'images/creative/p1.jpg', size: 'big' },
  { name: 'Nama Project 2', cat: 'Social Media Design', role: 'Isi peran Hanif', objective: 'Isi tujuan project', result: 'Isi hasil (jika ada)', img: 'images/creative/p2.jpg', size: 'tall' },
  { name: 'Nama Project 3', cat: 'Presentation Design', role: 'Isi peran Hanif', objective: 'Isi tujuan project', result: 'Isi hasil (jika ada)', img: 'images/creative/p3.jpg', size: 'wide' },
  { name: 'Nama Project 4', cat: 'Digital Campaign', role: 'Isi peran Hanif', objective: 'Isi tujuan project', result: 'Isi hasil (jika ada)', img: 'images/creative/p4.jpg', size: 'tall' },
  { name: 'Nama Project 5', cat: 'Social Media Management', role: 'Isi peran Hanif', objective: 'Isi tujuan project', result: 'Isi hasil (jika ada)', img: 'images/creative/p5.jpg', size: 'big' },
]

const experience = [
  ['2024 – sekarang', 'Isi peran / klien', 'Isi keterangan singkat'],
  ['2023', 'Isi peran / kolaborasi', 'Isi keterangan singkat'],
]

const inView = { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-60px' }, transition: { duration: 0.6 } }

export default function Creative() {
  useTheme('#101010', '#f4f4f4')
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

      <div className={s.marquee} aria-hidden>
        <div className={s.track}>
          {[...services, ...services].map(([n], i) => <span key={i}>{n}</span>)}
        </div>
      </div>

      <section className={s.about}>
        {/* TODO: tulis perjalanan di desain dan digital marketing */}
        <Heading tag="p">Isi ringkasan perjalanan Hanif di dunia desain dan digital marketing: dari mana mulai, apa fokusnya, dan cara kerjanya.</Heading>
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
        <Stagger className={s.grid} gap={0.1}>
          {projects.map((p) => (
            <motion.article variants={rise} key={p.name} className={`${s.card} ${s[p.size]}`} tabIndex={0} data-cursor="Details">
              <Img src={p.img} alt={p.name} className={s.cardImg} />
              <div className={s.cardTitle}><span>{p.name}</span><span>{p.cat}</span></div>
              <div className={s.cardInfo}>
                <dl>
                  <dt>Peran</dt><dd>{p.role}</dd>
                  <dt>Objective</dt><dd>{p.objective}</dd>
                  <dt>Hasil</dt><dd>{p.result}</dd>
                </dl>
              </div>
            </motion.article>
          ))}
        </Stagger>
      </section>

      <section id="case" className={s.caseStudy}>
        <h2>Case study</h2>
        <div className={s.caseGrid}>
          <h3>Nama project unggulan</h3>
          <div>
            <h4>Tantangan</h4><p>Isi masalah atau kebutuhan klien.</p>
            <h4>Proses</h4><p>Isi langkah kerja: riset, konsep, eksekusi.</p>
            <h4>Hasil</h4><p>Isi dampak yang bisa diukur atau dirasakan.</p>
          </div>
        </div>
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
        <Magnetic><a href={wa} target="_blank" rel="noreferrer" className={s.cta}><MessageCircle size={18} /> Chat via WhatsApp <ArrowUpRight size={18} /></a></Magnetic>
        <Link to="/mc" className={s.switch}>Lihat portfolio Master of Ceremony</Link>
      </section>
    </div>
  )
}
