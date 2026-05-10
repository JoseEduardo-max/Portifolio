import { motion } from 'framer-motion'
import { skills } from '../data/index.js'
import SectionHeader from '../components/SectionHeader.jsx'

const VP = { once: true, margin: '-60px' }

function SkillCard({ skill, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VP}
      transition={{ duration: 0.6, delay: index * 0.038, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{
        y: -5, scale: 1.02,
        borderColor: 'rgba(59,127,255,0.35)',
        boxShadow: '0 18px 48px rgba(0,0,0,0.55), 0 0 28px rgba(59,127,255,0.08)',
      }}
      style={{
        background: 'var(--color-surface)', border: '1px solid var(--color-border)',
        borderRadius: 16, padding: '1.4rem 1.1rem', textAlign: 'center',
        position: 'relative', overflow: 'hidden',
        transition: 'border-color 0.3s',
      }}
    >
      {/* Icon */}
      <div style={{
        width: 46, height: 46, borderRadius: 11, margin: '0 auto 0.9rem',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: 'var(--color-surface2)', border: '1px solid var(--color-border2)',
        fontFamily: 'var(--font-syne)', fontWeight: 800, fontSize: '1rem',
        color: 'var(--color-brand-cyan)',
      }}>
        {skill.abbr}
      </div>

      <p style={{ color: 'var(--color-text)', fontSize: '0.84rem', fontWeight: 500 }}>{skill.name}</p>

      {/* Bar */}
      <div style={{ height: 2, background: 'var(--color-border)', borderRadius: 2, marginTop: '0.75rem', overflow: 'hidden' }}>
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${skill.level}%` }}
          viewport={VP}
          transition={{ duration: 1.1, delay: index * 0.04 + 0.2, ease: [0.16, 1, 0.3, 1] }}
          style={{ height: '100%', background: 'linear-gradient(90deg,#3b7fff,#00cfff)', borderRadius: 2 }}
        />
      </div>
      <p style={{ color: 'var(--color-dim)', fontSize: '0.7rem', marginTop: '0.35rem' }}>{skill.level}%</p>
    </motion.div>
  )
}

export default function Skills() {
  return (
    <section id="skills" style={{ background: 'var(--color-black)', position: 'relative', zIndex: 2 }}>
      <div style={{ maxWidth: 1160, margin: '0 auto', padding: '7rem 2rem' }}>
        <SectionHeader
          label="Habilidades"
          title="Stack"
          accent="Técnica"
          subtitle="Tecnologias que uso para construir produtos modernos e escaláveis."
        />

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(148px, 1fr))',
          gap: '0.9rem',
        }}>
          {skills.map((skill, i) => (
            <SkillCard key={skill.name} skill={skill} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
