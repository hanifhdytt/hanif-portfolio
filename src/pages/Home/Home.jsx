import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight, Plus, MessageCircle, Instagram, Linkedin } from 'lucide-react'
import Navbar from '../../components/Navbar/Navbar.jsx'
import Img from '../../components/Img.jsx'
import { go } from '../../components/scrollTo.js'
import Magnetic from '../../components/Magnetic.jsx'
import { TiltLink } from '../../components/Tilt.jsx'
import { Stagger, Heading, rise } from '../../components/Reveal.jsx'
import s from './Home.module.css'

// TODO: ganti nomor WhatsApp dan link social media
const WA = '62XXXXXXXXXX'
const waLink = `https://wa.me/${WA}?text=${encodeURIComponent('Halo Hanif, saya ingin berdiskusi tentang kerja sama.')}`
const INSTAGRAM = 'https://instagram.com/'
const LINKEDIN = 'https://linkedin.com/'

// TODO: ganti nama project / event dengan yang asli. Foto: public/images/creative & public/images/mc
const creative = [
  { name: 'Nama Project 1', cat: 'Branding', img: 'images/creative/p1.jpg' },
  { name: 'Nama Project 2', cat: 'Social Media Design', img: 'images/creative/p2.jpg' },
  { name: 'Nama Project 3', cat: 'Digital Campaign', img: 'images/creative/p3.jpg' },
]
const mc = [
  { tag: 'Corporate', name: 'Nama event', img: 'images/mc/portrait.jpg' },
  { tag: 'Campus', name: 'Nama event', img: 'images/mc/h1.jpg' },
  { tag: 'Ceremonial', name: 'Nama event', img: 'images/mc/h2.jpg' },
  { tag: 'Community', name: 'Nama event', img: 'images/mc/h3.jpg' },
]

const line = (i) => ({
  initial: { y: '105%' }, animate: { y: 0 },
  transition: { duration: 0.8, delay: 0.15 + i * 0.12, ease: [0.22, 1, 0.36, 1] },
})

export default function Home() {
  const heroRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '14%'])
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.15])
  const copyY = useTransform(scrollYProgress, [0, 1], [0, -70])
  const copyOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0])
  return (
    <div>
      <Navbar variant="glass" sections={[['Portfolio', 'portfolio'], ['Contact', 'contact']]} />

      {/* HERO */}
      <section className={s.hero} ref={heroRef}>
        <motion.div className={s.heroImgWrap} style={{ y: imgY, scale: imgScale }}>
          <Img src="images/profile/hanif.jpg" alt="Potret Hanif Hidayat" className={s.heroImg} />
        </motion.div>
        <div className={s.shade} />
        <div className={s.heroInner}>
          <motion.div className={s.top} style={{ y: copyY, opacity: copyOpacity }}>
            <div className={s.copy}>
              <h1>
                {['Two different fields.', 'One creative mind.'].map((l, i) => (
                  <span className={s.mask} key={l}><motion.span {...line(i)}>{l}</motion.span></span>
                ))}
              </h1>
              <p className={s.sub}>Visual communication, digital strategy, and live hosting by Hanif Hidayat.</p>
              <Magnetic>
                <a href="#portfolio" onClick={go('portfolio')} className={s.cta}>
                  <span>Explore My Portfolio</span>
                  <span className={s.ctaIcon}><ArrowUpRight size={18} /></span>
                </a>
              </Magnetic>
            </div>
            <motion.div className={s.keywords} variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1, delayChildren: 0.7 } } }} initial="hidden" animate="show">
              {['Branding', 'Digital Marketing', 'Event Hosting', 'Public Speaking'].map((k) => <motion.span key={k} variants={rise}>{k}</motion.span>)}
              <motion.small variants={rise}>Creative work and stage presence, one professional.</motion.small>
            </motion.div>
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
            <TiltLink to="/creative" key={p.name} variants={rise} data-cursor="View" className={`${s.pcard} ${i === 1 ? s.mid : ''}`}>
              <Img src={p.img} alt={p.name} className={s.pimg} />
              <div className={s.cap}><b>{p.name}</b><span>{p.cat}</span></div>
            </TiltLink>
          ))}
        </Stagger>
        <div className={s.workFoot}>
          <p><Plus size={28} strokeWidth={1.2} /> Branding, social media, presentation, and digital campaigns.</p>
          <Magnetic><Link to="/creative" className={s.outline}>Explore Creative &amp; Digital <ArrowUpRight size={16} /></Link></Magnetic>
        </div>
      </section>

      {/* MC PREVIEW */}
      <section id="mc-preview" className={s.mc}>
        <div className={s.mcHead}>
          <div>
            <Heading tag="h2">Master of Ceremony</Heading>
            <Magnetic><Link to="/mc" className={s.pill}>View MC Portfolio <ArrowUpRight size={16} /></Link></Magnetic>
          </div>
          <p>Hosting formal, campus, ceremonial, and community events with calm, clear delivery.</p>
        </div>
        <Stagger className={s.stagger} gap={0.14}>
          {mc.map((m) => (
            <TiltLink max={4} to="/mc" key={m.tag} variants={rise} data-cursor="View" className={s.mcard}>
              <Img src={m.img} alt={m.name} className={s.pimg} />
              <span className={s.tagPill}>{m.tag}</span>
              <div className={s.cap}><b>{m.name}</b></div>
            </TiltLink>
          ))}
        </Stagger>
      </section>

      {/* CONTACT */}
      <section id="contact" className={s.contact}>
        <Heading tag="h2">Let's work together.</Heading>
        <Magnetic><a href={waLink} target="_blank" rel="noreferrer" className={s.waBtn}><MessageCircle size={18} /> Chat via WhatsApp</a></Magnetic>
        <footer>© {new Date().getFullYear()} Hanif Hidayat</footer>
      </section>
    </div>
  )
}
