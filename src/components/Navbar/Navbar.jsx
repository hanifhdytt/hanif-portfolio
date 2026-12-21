import { useState, useEffect, useRef } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { go } from '../scrollTo.js'
import s from './Navbar.module.css'

const pages = [
  ['/', 'Home'],
  ['/creative', 'Creative & Digital'],
  ['/mc', 'Master of Ceremony'],
]

// variant: 'light' (home) | 'dark' (creative) | 'elegant' (mc)
// sections: [[label, id], ...] -> link ke section pada halaman yang sedang dibuka
export default function Navbar({ variant = 'light', sections = [] }) {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => setOpen(false), [pathname])
  const close = () => setOpen(false)
  const ref = useRef(null)

  useEffect(() => {
    if (!open) return
    const outside = (e) => { if (!ref.current?.contains(e.target)) setOpen(false) }
    const esc = (e) => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('keydown', esc)
    return () => { document.removeEventListener('pointerdown', outside); document.removeEventListener('keydown', esc) }
  }, [open])

  return (
    <header ref={ref} className={`${s.bar} ${s[variant]}`}>
      <Link to="/" className={s.logo}>Hanif Hidayat</Link>
      <button className={s.toggle} onClick={() => setOpen(!open)} aria-label={open ? 'Tutup menu' : 'Buka menu'} aria-expanded={open}>
        {open ? <X size={22} /> : <Menu size={22} />}
      </button>
      <nav className={`${s.menu} ${open ? s.open : ''}`} aria-label="Navigasi utama">
        <div className={s.group}>
          {sections.map(([label, id]) => (
            <a key={id} href={`#/${pathname === '/' ? '' : pathname.slice(1)}`} onClick={go(id, close)}>{label}</a>
          ))}
        </div>
        <div className={`${s.group} ${s.pages}`}>
          {pages.map(([to, label]) => (
            <NavLink key={to} to={to} end={to === '/'} onClick={(e) => { if (to === pathname) { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) } close() }} className={({ isActive }) => (isActive ? s.active : '')}>{label}</NavLink>
          ))}
        </div>
      </nav>
    </header>
  )
}
