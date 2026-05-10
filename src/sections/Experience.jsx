import { motion } from 'framer-motion'
import { experiences } from '../data/index.js'
import SectionHeader from '../components/SectionHeader.jsx'

const VP = { once: true, margin: '-60px' }

export default function Experience() {
  return (
    <section id="experience" style={{ background: 'var(--color-surface)', position: 'relative', zIndex: 2 }}>
      <div style={{ maxWidth: 1160, margin: '0 auto', padding: '7rem 2rem' }}>
        <SectionHeader label="Carreira" title="Experiência" accent="Profissional" />

        <div style={{ position: 'relative', paddingLeft: '2rem', maxWidth: 760 }}>
          {/* vertical line */}
          <div style={{ position:'absolute', left:0, top:0, bottom:0, width:1, background:'linear-gradient(to bottom, #3b7fff, #00cfff, transparent)' }} />

          {experiences.map((exp, i) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: -22 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={VP}
              transition={{ duration: 0.7, delay: i * 0.14, ease: [0.16, 1, 0.3, 1] }}
              style={{ position:'relative', paddingLeft:'2rem', paddingBottom: i < experiences.length - 1 ? '2.8rem' : 0 }}
            >
              {/* dot */}
              <div style={{
                position:'absolute', left:-2, top:4, width:10, height:10, borderRadius:'50%',
                background:'var(--color-brand-cyan)', transform:'translateX(-50%)',
                boxShadow:'0 0 14px rgba(0,207,255,0.6)',
              }} />

              <motion.div
                whileHover={{ x: 4, borderColor: 'rgba(59,127,255,0.32)' }}
                style={{
                  background:'var(--color-surface2)', border:'1px solid var(--color-border)',
                  borderRadius:16, padding:'1.6rem 1.8rem',
                }}
              >
                <p style={{ fontSize:'0.7rem', fontWeight:500, letterSpacing:'0.12em', textTransform:'uppercase', color:'var(--color-brand-cyan)', marginBottom:'0.4rem' }}>{exp.period}</p>
                <h3 style={{ fontFamily:'var(--font-syne)', fontWeight:700, fontSize:'1.15rem', color:'var(--color-text)', letterSpacing:'-0.01em' }}>{exp.role}</h3>
                <p style={{ color:'var(--color-muted)', fontSize:'0.84rem', fontWeight:300, margin:'0.25rem 0 1rem' }}>{exp.company} · {exp.location}</p>
                <ul style={{ listStyle:'none', display:'flex', flexDirection:'column', gap:'0.45rem' }}>
                  {exp.bullets.map((b, j) => (
                    <li key={j} style={{ display:'flex', alignItems:'flex-start', gap:'0.55rem', fontSize:'0.84rem', color:'var(--color-muted)', fontWeight:300, lineHeight:1.55 }}>
                      <span style={{ color:'#3b7fff', fontSize:'0.65rem', marginTop:'0.22rem', flexShrink:0 }}>▸</span>
                      {b}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
