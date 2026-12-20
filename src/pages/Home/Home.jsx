import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight, Plus, MessageCircle, Instagram, Linkedin } from 'lucide-react'
import Navbar from '../../components/Navbar/Navbar.jsx'
import Img from '../../components/Img.jsx'
import { go } from '../../components/scrollTo.js'
import { Stagger, Heading, rise } from '../../components/Reveal.jsx'
import s from './Home.module.css'

const MotionLink = motion.create(Link)

// TODO: ganti nomor WhatsApp dan link social media
const WA = '6285942594780'
const waLink = `https://wa.me/${WA}?text=${encodeURIComponent('Halo Hanif, saya ingin berdiskusi tentang kerja sama.')}`
const INSTAGRAM = 'https://www.instagram.com/hanifhdytt/'
const LINKEDIN = 'https://linkedin.com/'

// TODO: ganti nama project / event dengan yang asli. Foto: public/images/creative & public/images/mc
const creative = [
  { name: 'Duta Kampus ULBI', cat: 'Branding', img: 'images/creative/p1.png' },
  { name: 'Duta Kampus ULBI', cat: 'Social Media Design', img: 'images/creative/p2.png' },
  { name: 'Digital Marketing KAI', cat: 'Digital Campaign', img: 'images/creative/p3.png' },
]
const mc = [
  { tag: 'Corporate', name: 'Peringatan 40th ISTMI', img: 'images/mc/portrait.png' },
  { tag: 'Campus', name: 'Digination HIMABIG', img: 'images/mc/h1.JPG' },
  { tag: 'Ceremonial', name: 'Launching Beasiswa APERTI BUMN', img: 'images/mc/h2.jpeg' },
  { tag: 'Community', name: 'Kuliah Umum Bisnis Digital', img: 'images/mc/h3.jpeg' },
]

export default function Home() {
  return (
    <div>
      <Navbar variant="glass" sections={[['Portfolio', 'portfolio'], ['Contact', 'contact']]} />

      {/* HERO */}
      <section className={s.hero}>
        <div className={s.photo}>
          <Img src="images/profile/hanif.jpg" alt="Hanif Hidayat" className={s.heroImg} eager />
        </div>
        <div className={s.shade} />
        <div className={s.heroInner}>
          <motion.div className={s.copy} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: 'easeOut' }}>
            <h1><span>Two different fields.</span><span>One creative mind.</span></h1>
            <p className={s.sub}>Visual communication, digital strategy, and live hosting by Hanif Hidayat.</p>
            <a href="#portfolio" onClick={go('portfolio')} className={s.cta}>
              <span>Explore My Portfolio</span>
              <span className={s.ctaIcon}><ArrowUpRight size={18} /></span>
            </a>
          </motion.div>
          <div className={s.bottom}>
            <div className={s.quick}>
              <Link to="/creative" className={s.glass}><span>Creative &amp; Digital</span><ArrowUpRight size={16} /></Link>
              <Link to="/mc" className={s.glass}><span>Master of Ceremony</span><ArrowUpRight size={16} /></Link>
            </div>
            <div className={s.socials}>
              <a href={INSTAGRAM} target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={18} /></a>
              <a href={LINKEDIN} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a>
              <a href={waLink} target="_blank" rel="noreferrer" aria-label="WhatsApp"><MessageCircle size={18} /></a>
            </div>
          </div>
        </div>
      </section>

      {/* CREATIVE PREVIEW */}
      <section id="portfolio" className={s.work}>
        <Heading tag="h2" className={s.workHead}>
          Creative &amp; Digital<span className={s.box}>Selected works</span><br />
          Design with a clear purpose
        </Heading>
        <Stagger className={s.trio}>
          {creative.map((p, i) => (
            <MotionLink to="/creative" key={p.name} variants={rise} className={`${s.pcard} ${i === 1 ? s.mid : ''}`}>
              <Img src={p.img} alt={p.name} className={s.pimg} />
              <div className={s.cap}><b>{p.name}</b><span>{p.cat}</span></div>
            </MotionLink>
          ))}
        </Stagger>
        <div className={s.workFoot}>
          <p><Plus size={28} strokeWidth={1.2} /> Branding, social media, presentation, and digital campaigns.</p>
          <Link to="/creative" className={s.outline}>Explore Creative &amp; Digital <ArrowUpRight size={16} /></Link>
        </div>
      </section>

      {/* MC PREVIEW */}
      <section id="mc-preview" className={s.mc}>
        <div className={s.mcHead}>
          <div>
            <Heading tag="h2">Master of Ceremony</Heading>
            <Link to="/mc" className={s.pill}>View MC Portfolio <ArrowUpRight size={16} /></Link>
          </div>
          <p>Hosting formal, campus, ceremonial, and community events with calm, clear delivery.</p>
        </div>
        <Stagger className={s.stagger}>
          {mc.map((m) => (
            <MotionLink to="/mc" key={m.tag} variants={rise} className={s.mcard}>
              <Img src={m.img} alt={m.name} className={s.pimg} />
              <span className={s.tagPill}>{m.tag}</span>
              <div className={s.cap}><b>{m.name}</b></div>
            </MotionLink>
          ))}
        </Stagger>
      </section>

      {/* CONTACT */}
      <section id="contact" className={s.contact}>
        <Heading tag="h2">Let's work together.</Heading>
        <a href={waLink} target="_blank" rel="noreferrer" className={s.waBtn}><MessageCircle size={18} /> Chat via WhatsApp</a>
        <footer>© {new Date().getFullYear()} Hanif Hidayat</footer>
      </section>
    </div>
  )
}
