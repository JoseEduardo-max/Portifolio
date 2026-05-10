import { motion } from 'framer-motion'
import { ArrowRight, Download } from 'lucide-react'
import { personal } from '../data/index.js'

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.11 } },
}
const item = {
  hidden:  { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
}
const badgeItem = {
  hidden:  { opacity: 0, y: -16 },
  visible: { opacity: 1, y: 0,  transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
}

const SOCIALS = [
  { label: 'GH', href: personal.github,   title: 'GitHub' },
  { label: 'LI', href: personal.linkedin, title: 'LinkedIn' },
  { label: 'EM', href: `mailto:${personal.email}`, title: 'Email' },
]

export default function Hero() {
  return (
    <section
      id="hero"
      style={{
        position: 'relative', minHeight: '100vh', overflow: 'hidden',
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        textAlign: 'center', padding: '6rem 1.5rem 4rem',
      }}
    >
      {/* ── Background orbs ── */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none' }}>
        <div
          className="animate-orb-1"
          style={{
            position: 'absolute', top: '-8%', left: '-12%',
            width: 580, height: 580, borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(59,127,255,0.22), transparent 68%)',
            filter: 'blur(90px)',
          }}
        />
        <div
          className="animate-orb-2"
          style={{
            position: 'absolute', top: '28%', right: '-8%',
            width: 480, height: 480, borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(0,207,255,0.14), transparent 68%)',
            filter: 'blur(90px)',
          }}
        />
        <div
          className="animate-orb-3"
          style={{
            position: 'absolute', bottom: '2%', left: '32%',
            width: 400, height: 400, borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(100,60,255,0.1), transparent 68%)',
            filter: 'blur(90px)',
          }}
        />
        <div className="grid-bg" style={{ position: 'absolute', inset: 0 }} />
      </div>

      {/* ── Content ── */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="visible"
        style={{ position: 'relative', zIndex: 2, maxWidth: 860, width: '100%' }}
      >
        {/* Badge */}
        <motion.div variants={badgeItem} style={{ display: 'flex', justifyContent: 'center', marginBottom: '2rem' }}>
          <span style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
            borderRadius: 999, padding: '0.32rem 1rem',
            background: 'rgba(59,127,255,0.08)', border: '1px solid rgba(59,127,255,0.24)',
            fontSize: '0.7rem', letterSpacing: '0.12em', textTransform: 'uppercase',
            color: 'var(--color-brand-blue)', fontWeight: 500,
          }}>
            <span className="animate-blink" style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--color-brand-cyan)', display: 'inline-block' }} />
            Disponível para projetos
          </span>
        </motion.div>

        {/* Name */}
        <motion.div variants={item}>
          <h1 style={{
            fontFamily: 'var(--font-syne)', fontWeight: 800,
            fontSize: 'clamp(3rem, 9.5vw, 8.5rem)', lineHeight: 0.93,
            letterSpacing: '-0.045em',
          }}>
            <span style={{ display: 'block', color: 'var(--color-text)' }}>JOSÉ EDUARDO</span>
            <span className="gradient-text" style={{ display: 'block' }}>ARAÚJO</span>
          </h1>
        </motion.div>

        {/* Role */}
        <motion.p
          variants={item}
          style={{
            fontFamily: 'var(--font-syne)', fontWeight: 600, marginTop: '1rem',
            fontSize: 'clamp(0.82rem, 2.2vw, 1.2rem)',
            letterSpacing: '0.16em', textTransform: 'uppercase',
            color: 'var(--color-brand-cyan)',
          }}
        >
          {personal.role}
        </motion.p>

        {/* Subtitle */}
        <motion.p
          variants={item}
          style={{
            color: 'var(--color-muted)', fontWeight: 300, lineHeight: 1.82,
            fontSize: 'clamp(0.85rem, 1.3vw, 0.98rem)',
            maxWidth: 540, margin: '1.4rem auto 0',
          }}
        >
          {personal.subtitle}
        </motion.p>

        {/* Buttons */}
        <motion.div
          variants={item}
          style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginTop: '2.4rem', flexWrap: 'wrap' }}
        >
          <motion.button
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
            whileHover={{ y: -2, boxShadow: '0 0 48px rgba(59,127,255,0.5)' }}
            whileTap={{ scale: 0.97 }}
            style={{
              display: 'flex', alignItems: 'center', gap: '0.45rem',
              background: 'linear-gradient(135deg,#3b7fff,#00cfff)',
              color: '#fff', fontWeight: 500, fontSize: '0.88rem',
              padding: '0.75rem 1.9rem', borderRadius: 9, border: 'none', cursor: 'none',
              boxShadow: '0 0 28px rgba(59,127,255,0.28)',
            }}
          >
            Ver Projetos <ArrowRight size={15} />
          </motion.button>

          <motion.button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            whileHover={{ y: -2, borderColor: 'var(--color-brand-blue)', color: 'var(--color-brand-cyan)' }}
            whileTap={{ scale: 0.97 }}
            style={{
              display: 'flex', alignItems: 'center', gap: '0.45rem',
              border: '1px solid var(--color-border3)', color: 'var(--color-text)',
              fontWeight: 500, fontSize: '0.88rem',
              padding: '0.75rem 1.9rem', borderRadius: 9,
              background: 'rgba(255,255,255,0.03)', cursor: 'none',
            }}
          >
            <Download size={15} /> Download CV
          </motion.button>
        </motion.div>

        {/* Socials */}
        <motion.div
          variants={item}
          style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', marginTop: '1.8rem' }}
        >
          {SOCIALS.map((s) => (
            <motion.a
              key={s.label}
              href={s.href}
              target={s.label !== 'EM' ? '_blank' : undefined}
              rel="noreferrer"
              title={s.title}
              whileHover={{ y: -3, borderColor: 'var(--color-brand-cyan)', color: 'var(--color-brand-cyan)', background: 'rgba(0,207,255,0.06)' }}
              style={{
                width: 40, height: 40, borderRadius: 9,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                border: '1px solid var(--color-border2)', color: 'var(--color-muted)',
                fontSize: '0.7rem', fontWeight: 700, textDecoration: 'none',
                transition: 'all 0.2s',
              }}
            >
              {s.label}
            </motion.a>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        style={{
          position: 'absolute', bottom: '2.5rem', left: '50%', transform: 'translateX(-50%)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.4rem',
          color: 'var(--color-dim)', fontSize: '0.62rem', letterSpacing: '0.16em', textTransform: 'uppercase',
          zIndex: 2,
        }}
      >
        <span>Scroll</span>
        <div
          className="animate-scroll"
          style={{ width: 1, height: 46, background: 'linear-gradient(var(--color-brand-cyan), transparent)' }}
        />
      </motion.div>
    </section>
  )
}
