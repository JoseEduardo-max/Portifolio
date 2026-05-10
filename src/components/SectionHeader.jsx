import { motion } from 'framer-motion'

const fadeUp = {
  hidden:  { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] } },
}

export default function SectionHeader({ label, title, accent, subtitle }) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
      style={{ marginBottom: '3rem' }}
    >
      <span
        className="section-label"
        style={{ fontSize: '0.68rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--color-brand-cyan)', fontWeight: 500 }}
      >
        {label}
      </span>

      <h2
        style={{
          fontFamily: 'var(--font-syne)', fontWeight: 800, marginTop: '0.6rem',
          fontSize: 'clamp(2rem, 4.5vw, 3.2rem)', letterSpacing: '-0.03em', lineHeight: 1.05,
        }}
      >
        {title}{' '}
        {accent && <span className="gradient-text">{accent}</span>}
      </h2>

      {subtitle && (
        <p style={{ color: 'var(--color-muted)', fontSize: '0.93rem', fontWeight: 300, marginTop: '0.8rem', maxWidth: 480, lineHeight: 1.75 }}>
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}
