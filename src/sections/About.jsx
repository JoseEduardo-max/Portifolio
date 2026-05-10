import { motion } from 'framer-motion'
import { ArrowRight, MapPin } from 'lucide-react'
import { aboutParagraphs, aboutStats, personal } from '../data/index.js'
import SectionHeader from '../components/SectionHeader.jsx'

const fadeLeft  = { hidden: { opacity:0, x:-40 }, visible: { opacity:1, x:0, transition:{ duration:0.8, ease:[0.16,1,0.3,1] } } }
const fadeRight = { hidden: { opacity:0, x: 40 }, visible: { opacity:1, x:0, transition:{ duration:0.8, ease:[0.16,1,0.3,1], delay:0.12 } } }

const VP = { once: true, margin: '-70px' }

export default function About() {
  return (
    <section id="about" style={{ background: 'var(--color-surface)', position: 'relative', zIndex: 2 }}>
      <div style={{ maxWidth: 1160, margin: '0 auto', padding: '7rem 2rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '5rem', alignItems: 'center' }}>

          {/* ── Left: visual ── */}
          <motion.div variants={fadeLeft} initial="hidden" whileInView="visible" viewport={VP}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem', maxWidth: 340 }}>

              {/* Avatar card */}
              <div style={{
                position: 'relative', borderRadius: 20, overflow: 'hidden',
                background: 'var(--color-surface2)', border: '1px solid var(--color-border2)',
                aspectRatio: '3/4',
              }}>
                {/* glow */}
                <div style={{ position:'absolute', top:-40, left:-40, width:180, height:180, borderRadius:'50%', background:'radial-gradient(circle,rgba(59,127,255,0.28),transparent)', filter:'blur(36px)', pointerEvents:'none' }} />
                {/* watermark */}
                <span style={{ position:'absolute', bottom:-8, right:-4, fontFamily:'var(--font-syne)', fontWeight:800, fontSize:'7rem', color:'rgba(59,127,255,0.04)', lineHeight:1, letterSpacing:'-0.05em', userSelect:'none' }}>JE</span>

                <div style={{ width:'100%', height:'100%', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:'1.2rem', position:'relative', zIndex:1 }}>
                  {/* Avatar circle */}
                  <div style={{ position:'relative', width:112, height:112 }}>
                    <div style={{
                      width:'100%', height:'100%', borderRadius:'50%',
                      background:'linear-gradient(135deg,#3b7fff,#00cfff)',
                      display:'flex', alignItems:'center', justifyContent:'center',
                      fontFamily:'var(--font-syne)', fontWeight:800, fontSize:'2.2rem', color:'#fff',
                    }}>JE</div>
                    <motion.div
                      className="animate-spin-slow"
                      style={{ position:'absolute', inset:-4, borderRadius:'50%', border:'1px dashed rgba(0,207,255,0.3)', pointerEvents:'none' }}
                    />
                  </div>

                  {/* Tags */}
                  <div style={{ display:'flex', flexWrap:'wrap', gap:'0.4rem', justifyContent:'center', padding:'0 1.4rem' }}>
                    {['React','Node.js','IA','Python'].map((t) => (
                      <span key={t} style={{
                        background:'rgba(59,127,255,0.08)', border:'1px solid rgba(59,127,255,0.2)',
                        borderRadius:999, padding:'0.25rem 0.7rem', fontSize:'0.7rem', color:'var(--color-brand-blue)', fontWeight:500,
                      }}>{t}</span>
                    ))}
                  </div>

                  {/* Location */}
                  <div style={{ display:'flex', alignItems:'center', gap:'0.35rem', color:'var(--color-muted)', fontSize:'0.78rem', fontWeight:300 }}>
                    <MapPin size={13} /> {personal.location}
                  </div>
                </div>
              </div>

              {/* Stats */}
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'0.75rem' }}>
                {aboutStats.map((s) => (
                  <div key={s.label} style={{ background:'var(--color-surface2)', border:'1px solid var(--color-border)', borderRadius:12, padding:'0.9rem 1.1rem' }}>
                    <p style={{ fontFamily:'var(--font-syne)', fontWeight:800, fontSize:'1.55rem', color:'var(--color-brand-cyan)' }}>{s.value}</p>
                    <p style={{ color:'var(--color-muted)', fontSize:'0.72rem', marginTop:'0.1rem', fontWeight:300 }}>{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* ── Right: text ── */}
          <motion.div variants={fadeRight} initial="hidden" whileInView="visible" viewport={VP}>
            <SectionHeader label="Sobre mim" title="Quem sou" accent="eu?" />

            <div style={{ display:'flex', flexDirection:'column', gap:'1.1rem' }}>
              {aboutParagraphs.map((p, i) => (
                <p key={i} style={{ color:'var(--color-muted)', fontWeight:300, lineHeight:1.85, fontSize:'0.95rem' }}>{p}</p>
              ))}
            </div>

            <div style={{ display:'flex', gap:'0.8rem', marginTop:'2rem', flexWrap:'wrap' }}>
              <motion.button
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior:'smooth' })}
                whileHover={{ y:-2, boxShadow:'0 0 30px rgba(59,127,255,0.4)' }}
                whileTap={{ scale:0.97 }}
                style={{
                  display:'flex', alignItems:'center', gap:'0.4rem',
                  background:'linear-gradient(135deg,#3b7fff,#00cfff)', color:'#fff',
                  fontWeight:500, fontSize:'0.85rem', padding:'0.7rem 1.6rem', borderRadius:8, border:'none', cursor:'none',
                }}
              >
                Ver projetos <ArrowRight size={14} />
              </motion.button>

              <motion.button
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior:'smooth' })}
                whileHover={{ y:-2, borderColor:'var(--color-brand-blue)', color:'var(--color-brand-cyan)' }}
                whileTap={{ scale:0.97 }}
                style={{
                  border:'1px solid var(--color-border3)', color:'var(--color-text)',
                  fontWeight:500, fontSize:'0.85rem', padding:'0.7rem 1.6rem', borderRadius:8,
                  background:'transparent', cursor:'none',
                }}
              >
                Contato
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
