import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Home from './pages/Home/Home.jsx'
import Creative from './pages/Creative/Creative.jsx'
import MasterOfCeremony from './pages/MasterOfCeremony/MasterOfCeremony.jsx'

// Setiap halaman baru selalu mulai dari paling atas
function ScrollTop() {
  useEffect(() => { window.scrollTo({ top: 0, left: 0, behavior: 'instant' }) }, [])
  return null
}

export default function App() {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait">
      <motion.div key={location.pathname} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
        <ScrollTop />
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/creative" element={<Creative />} />
          <Route path="/mc" element={<MasterOfCeremony />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  )
}
