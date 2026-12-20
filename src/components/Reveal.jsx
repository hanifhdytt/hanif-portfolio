import { Children } from 'react'
import { motion } from 'framer-motion'

const ease = [0.22, 1, 0.36, 1]
const vp = { once: true, margin: '-80px' }

export const container = { hidden: {}, show: { transition: { staggerChildren: 0.12 } } }
export const rise = { hidden: { opacity: 0, y: 36 }, show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } } }

// Container yang memunculkan anak-anaknya (variants={rise}) satu per satu saat masuk layar
export function Stagger({ tag = 'div', children, ...rest }) {
  const Tag = motion[tag]
  return <Tag initial="hidden" whileInView="show" viewport={vp} variants={container} {...rest}>{children}</Tag>
}

const word = { hidden: { y: '110%' }, show: { y: 0, transition: { duration: 0.75, ease } } }
const mask = { display: 'inline-block', overflow: 'hidden', verticalAlign: 'top', paddingBottom: '0.12em', marginBottom: '-0.12em' }

// Judul yang muncul kata per kata dari balik "mask" saat masuk layar
export function Heading({ tag = 'h2', children, ...rest }) {
  const Tag = motion[tag]
  const out = []
  Children.toArray(children).forEach((p, i) => {
    if (typeof p === 'string') {
      p.split(' ').filter(Boolean).forEach((w, j) => out.push(
        <span key={`${i}-${j}`} style={mask}><motion.span variants={word} style={{ display: 'inline-block' }}>{w}</motion.span>{' '}</span>
      ))
    } else out.push(p)
  })
  return (
    <Tag initial="hidden" whileInView="show" viewport={vp} variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06 } } }} {...rest}>
      {out}
    </Tag>
  )
}
