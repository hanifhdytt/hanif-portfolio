import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import Home from './pages/Home/Home.jsx'
import Creative from './pages/Creative/Creative.jsx'
import MasterOfCeremony from './pages/MasterOfCeremony/MasterOfCeremony.jsx'
import Cursor from './components/Cursor.jsx'

// Setiap "dunia" punya warna tirai sendiri. Tirai menutup dengan warna tujuan, lalu membuka di halaman baru.
const worldColor = { '/': '#141414', '/creative': '#101010', '/mc': '#F7F5F0' }
const curtain = {
  enter: { clipPath: 'inset(0% 0 0% 0)' },
  idle: { clipPath: 'inset(50% 0 50% 0)', transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1] } },
  exit: (to) => ({ clipPath: 'inset(0% 0 0% 0)', backgroundColor: to, transition: { duration: 0.55, ease: [0.76, 0, 0.24, 1] } }),
}

function Page({ color, children }) {
  const reduce = useReducedMotion()
  return (
    <>
      {children}
      {!reduce && <motion.div className="curtain" style={{ background: color }} variants={curtain} initial="enter" animate="idle" exit="exit" />}
    </>
  )
}

export default function App() {
  const location = useLocation()
  const to = worldColor[location.pathname] || '#141414'
  return (
    <>
      <Cursor />
      <AnimatePresence mode="wait" custom={to}>
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Page color={worldColor['/']}><Home /></Page>} />
          <Route path="/creative" element={<Page color={worldColor['/creative']}><Creative /></Page>} />
          <Route path="/mc" element={<Page color={worldColor['/mc']}><MasterOfCeremony /></Page>} />
        </Routes>
      </AnimatePresence>
    </>
  )
}
