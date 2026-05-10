import { motion } from 'framer-motion'
import { education } from '../data/index.js'
import SectionHeader from '../components/SectionHeader.jsx'

const VP = { once: true, margin: '-60px' }

export default function Education() {
  return (
    <section id="education" style={{ background: 'var(--color-surface)', position: 'relative', zIndex: 2 }}>
      <div style={{ maxWidth: 1160, margin: '0 auto', padding: '7rem 2rem' }}>
        <SectionHeader label="Formação" title="Educação &" accent="Certificações" />

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.1rem', maxWidth: 740 }}>
          {education.map((edu, i) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VP}
              transition={{ duration: 0.7, delay: i * 0.13, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -5, borderColor: 'rgba(59,127,255,0.32)' }}
              style={{
                background: 'var(--color-surface2)', border: '1px solid var(--color-border)',
                borderRadius: 16, padding: '1.8rem', position: 'relative', overflow: 'hidden',
              }}
            >
              {/* Badge */}
              <div style={{
                width: 46, height: 46, borderRadius: 11, marginBottom: '1.1rem',
                display:'flex', alignItems:'center', justifyContent:'center',
                background:'linear-gradient(135deg,rgba(59,127,255,0.14),rgba(0,207,255,0.07))',
                border:'1px solid rgba(59,127,255,0.2)',
                fontFamily:'var(--font-syne)', fontWeight:800, fontSize:'0.95rem', color:'var(--color-brand-cyan)',
              }}>
                {edu.abbr}
              </div>

              <p style={{ fontSize:'0.68rem', fontWeight:500, letterSpacing:'0.12em', textTransform:'uppercase', color:'var(--color-brand-cyan)', marginBottom:'0.4rem' }}>{edu.period}</p>
              <h3 style={{ fontFamily:'var(--font-syne)', fontWeight:700, fontSize:'1.05rem', color:'var(--color-text)', letterSpacing:'-0.01em' }}>{edu.institution}</h3>
              <p style={{ color:'var(--color-muted)', fontSize:'0.83rem', fontWeight:300, marginTop:'0.25rem' }}>{edu.course}</p>

              <span style={{
                display:'inline-block', marginTop:'0.9rem',
                background: edu.ongoing ? 'rgba(0,207,255,0.08)' : 'rgba(59,127,255,0.08)',
                border: `1px solid ${edu.ongoing ? 'rgba(0,207,255,0.2)' : 'rgba(59,127,255,0.2)'}`,
                borderRadius:999, padding:'0.18rem 0.7rem',
                fontSize:'0.66rem', fontWeight:500, letterSpacing:'0.08em', textTransform:'uppercase',
                color: edu.ongoing ? 'var(--color-brand-cyan)' : 'var(--color-brand-blue)',
              }}>
                {edu.ongoing ? 'Em andamento' : 'Concluído'}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
