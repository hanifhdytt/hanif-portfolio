import { motion } from 'framer-motion'

// Animasi sederhana: muncul pelan (fade) saat masuk layar. Tidak ada efek lain.
const vp = { once: true, margin: '-60px' }
export const rise = { hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } } }

export function Stagger({ tag = 'div', children, ...rest }) {
  const Tag = motion[tag]
  return (
    <Tag initial="hidden" whileInView="show" viewport={vp} variants={{ hidden: {}, show: { transition: { staggerChildren: 0.07 } } }} {...rest}>
      {children}
    </Tag>
  )
}

export function Heading({ tag = 'h2', children, ...rest }) {
  const Tag = motion[tag]
  return <Tag initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={vp} transition={{ duration: 0.5, ease: 'easeOut' }} {...rest}>{children}</Tag>
}
