import { motion } from 'framer-motion'
import { Github, ExternalLink } from 'lucide-react'
import { projects } from '../data/index.js'
import SectionHeader from '../components/SectionHeader.jsx'

const VP = { once: true, margin: '-60px' }

function MockupWindow({ accent }) {
  return (
    <div style={{
      width: '82%', borderRadius: 10, overflow: 'hidden',
      background: 'var(--color-surface3)', border: '1px solid var(--color-border2)',
      boxShadow: '0 18px 55px rgba(0,0,0,0.8)',
    }}>
      <div style={{ height: 26, background: 'var(--color-surface)', borderBottom: '1px solid var(--color-border)', display: 'flex', alignItems: 'center', gap: 5, padding: '0 0.8rem' }}>
        {['#ff5f57','#ffbd2e','#28c840'].map((c) => <div key={c} style={{ width:7, height:7, borderRadius:'50%', background:c }} />)}
      </div>
      <div style={{ padding: '0.75rem', display:'flex', flexDirection:'column', gap:'0.55rem' }}>
        <div style={{ height:5, borderRadius:3, background:`linear-gradient(90deg,${accent},${accent}88)`, width:'68%', opacity:0.75 }} />
        <div style={{ height:5, borderRadius:3, background:'var(--color-border3)', width:'90%' }} />
        <div style={{ height:5, borderRadius:3, background:'var(--color-border3)', width:'55%' }} />
        <div style={{ height:5, borderRadius:3, background:'var(--color-border3)', width:'78%' }} />
        <div style={{ display:'flex', gap:5, marginTop:4 }}>
          <div style={{ height:16, width:48, borderRadius:4, background:`${accent}44` }} />
          <div style={{ height:16, width:48, borderRadius:4, background:'var(--color-border3)' }} />
        </div>
      </div>
    </div>
  )
}

function ProjectCard({ project, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VP}
      transition={{ duration: 0.7, delay: index * 0.11, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -7, borderColor: 'rgba(59,127,255,0.3)', boxShadow: '0 28px 65px rgba(0,0,0,0.7), 0 0 36px rgba(59,127,255,0.07)' }}
      style={{
        background: 'var(--color-surface)', border: '1px solid var(--color-border)',
        borderRadius: 20, overflow: 'hidden',
      }}
    >
      {/* Mockup */}
      <div style={{
        height: 192, background: 'var(--color-surface2)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        position: 'relative',
      }}>
        <MockupWindow accent={project.accent} />
        <div style={{ position:'absolute', bottom:0, left:0, right:0, height:56, background:'linear-gradient(transparent, rgba(8,8,15,0.92))', pointerEvents:'none' }} />
      </div>

      {/* Body */}
      <div style={{ padding: '1.5rem' }}>
        {/* Tags */}
        <div style={{ display:'flex', flexWrap:'wrap', gap:'0.35rem', marginBottom:'0.9rem' }}>
          {project.tags.map((t) => (
            <span key={t} style={{
              background:'rgba(59,127,255,0.07)', border:'1px solid rgba(59,127,255,0.18)',
              borderRadius:6, padding:'0.18rem 0.55rem', fontSize:'0.67rem', color:'var(--color-brand-blue)', fontWeight:500, letterSpacing:'0.03em',
            }}>{t}</span>
          ))}
        </div>

        <h3 style={{ fontFamily:'var(--font-syne)', fontWeight:700, fontSize:'1.1rem', color:'var(--color-text)', letterSpacing:'-0.01em', marginBottom:'0.45rem' }}>
          {project.title}
        </h3>
        <p style={{ color:'var(--color-muted)', fontSize:'0.83rem', fontWeight:300, lineHeight:1.7, marginBottom:'1.2rem' }}>
          {project.description}
        </p>

        {/* Actions */}
        <div style={{ display:'flex', gap:'0.65rem' }}>
          <motion.a
            href={project.github} target="_blank" rel="noreferrer"
            whileHover={{ borderColor:'var(--color-brand-blue)', color:'var(--color-brand-cyan)' }}
            style={{
              flex:1, display:'flex', alignItems:'center', justifyContent:'center', gap:'0.4rem',
              border:'1px solid var(--color-border2)', borderRadius:8, padding:'0.5rem',
              fontSize:'0.78rem', fontWeight:500, color:'var(--color-muted)', textDecoration:'none',
            }}
          >
            <Github size={13} /> GitHub
          </motion.a>
          <motion.a
            href={project.demo} target="_blank" rel="noreferrer"
            whileHover={{ background:'linear-gradient(135deg,#3b7fff,#00cfff)', color:'#fff', borderColor:'transparent', boxShadow:'0 0 18px rgba(59,127,255,0.4)' }}
            style={{
              flex:1, display:'flex', alignItems:'center', justifyContent:'center', gap:'0.4rem',
              background:'linear-gradient(135deg,rgba(59,127,255,0.13),rgba(0,207,255,0.08))',
              border:'1px solid rgba(59,127,255,0.28)', borderRadius:8, padding:'0.5rem',
              fontSize:'0.78rem', fontWeight:500, color:'var(--color-brand-cyan)', textDecoration:'none',
            }}
          >
            <ExternalLink size={13} /> Demo
          </motion.a>
        </div>
      </div>
    </motion.div>
  )
}

export default function Projects() {
  return (
    <section id="projects" style={{ background: 'var(--color-black)', position: 'relative', zIndex: 2 }}>
      <div style={{ maxWidth: 1160, margin: '0 auto', padding: '7rem 2rem' }}>
        <SectionHeader
          label="Portfólio"
          title="Projetos"
          accent="em Destaque"
          subtitle="Soluções construídas com foco em qualidade, escalabilidade e experiência do usuário."
        />

        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(320px, 1fr))', gap:'1.3rem' }}>
          {projects.map((p, i) => <ProjectCard key={p.id} project={p} index={i} />)}
        </div>
      </div>
    </section>
  )
}
