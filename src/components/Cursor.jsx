import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion'

// Kursor pengikut: titik kecil, membesar di link, dan menampilkan label di elemen ber-data-cursor
export default function Cursor() {
  const reduce = useReducedMotion()
  const [fine, setFine] = useState(false)
  const [hover, setHover] = useState(false)
  const [label, setLabel] = useState('')
  const x = useMotionValue(-100), y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.4 })
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.4 })

  useEffect(() => {
    if (reduce || !window.matchMedia('(pointer: fine)').matches) return
    setFine(true)
    const move = (e) => { x.set(e.clientX); y.set(e.clientY) }
    const over = (e) => {
      const t = e.target.closest?.('[data-cursor], a, button, input, summary')
      setHover(!!t)
      setLabel(t?.dataset?.cursor || '')
    }
    window.addEventListener('mousemove', move)
    document.addEventListener('mouseover', over)
    return () => { window.removeEventListener('mousemove', move); document.removeEventListener('mouseover', over) }
  }, [reduce, x, y])

  if (!fine) return null
  const size = label ? 84 : hover ? 46 : 14
  return (
    <motion.div className="cursor" style={{ x: sx, y: sy, mixBlendMode: label ? 'normal' : 'difference' }} aria-hidden>
      <motion.div className="cursorDot" animate={{ width: size, height: size }} transition={{ type: 'spring', stiffness: 350, damping: 28 }}>
        {label && <span>{label}</span>}
      </motion.div>
    </motion.div>
  )
}
