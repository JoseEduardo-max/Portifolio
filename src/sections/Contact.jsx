import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, Github, Linkedin, Send, CheckCircle } from 'lucide-react'
import { personal } from '../data/index.js'
import SectionHeader from '../components/SectionHeader.jsx'

const VP = { once: true, margin: '-60px' }

const fadeLeft  = { hidden:{opacity:0,x:-36}, visible:{opacity:1,x:0,transition:{duration:0.8,ease:[0.16,1,0.3,1]}} }
const fadeRight = { hidden:{opacity:0,x: 36}, visible:{opacity:1,x:0,transition:{duration:0.8,ease:[0.16,1,0.3,1],delay:0.1}} }

const CONTACTS = [
  { icon: Phone,    label:'Telefone', value: personal.phone,   href:`tel:+55${personal.phone.replace(/\D/g,'')}` },
  { icon: Mail,     label:'Email',    value: personal.email,   href:`mailto:${personal.email}` },
  { icon: Github,   label:'GitHub',   value:'JoseEduardo-max',  href: personal.github,   ext:true },
  { icon: Linkedin, label:'LinkedIn', value:'José Eduardo Araújo', href: personal.linkedin, ext:true },
]

const iStyle = {
  background:'var(--color-surface)', border:'1px solid var(--color-border2)',
  borderRadius:9, padding:'0.8rem 1rem', color:'var(--color-text)',
  fontFamily:'DM Sans, sans-serif', fontSize:'0.88rem', outline:'none',
  fontWeight:300, width:'100%', transition:'all 0.2s',
}

export default function Contact() {
  const [form, setForm]   = useState({ name:'', email:'', message:'' })
  const [sent, setSent]   = useState(false)
  const [focus, setFocus] = useState('')

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
    setForm({ name:'', email:'', message:'' })
    setTimeout(() => setSent(false), 3500)
  }

  const focusStyle = (key) => focus === key
    ? { ...iStyle, borderColor:'rgba(59,127,255,0.5)', background:'var(--color-surface2)', boxShadow:'0 0 0 3px rgba(59,127,255,0.07)' }
    : iStyle

  return (
    <section id="contact" style={{ background:'var(--color-black)', position:'relative', zIndex:2 }}>
      <div style={{ maxWidth:1160, margin:'0 auto', padding:'7rem 2rem' }}>
        <SectionHeader
          label="Contato"
          title="Vamos"
          accent="Conversar?"
          subtitle="Aberto a oportunidades, projetos freelance e colaborações. Respondo em até 24h."
        />

        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(300px, 1fr))', gap:'4rem', alignItems:'start' }}>

          {/* Info */}
          <motion.div variants={fadeLeft} initial="hidden" whileInView="visible" viewport={VP}
            style={{ display:'flex', flexDirection:'column', gap:'0.9rem' }}>
            {CONTACTS.map(({ icon:Icon, label, value, href, ext }) => (
              <motion.a key={label} href={href} target={ext?'_blank':undefined} rel={ext?'noreferrer':undefined}
                whileHover={{ x:4, borderColor:'rgba(59,127,255,0.3)', background:'var(--color-surface2)' }}
                style={{
                  display:'flex', alignItems:'center', gap:'0.9rem', padding:'1.1rem 1.3rem',
                  background:'var(--color-surface)', border:'1px solid var(--color-border)',
                  borderRadius:14, textDecoration:'none', color:'inherit',
                }}
              >
                <div style={{
                  width:40, height:40, borderRadius:9, flexShrink:0,
                  display:'flex', alignItems:'center', justifyContent:'center',
                  background:'rgba(59,127,255,0.1)', border:'1px solid rgba(59,127,255,0.2)',
                  color:'var(--color-brand-blue)',
                }}>
                  <Icon size={17} />
                </div>
                <div>
                  <p style={{ fontSize:'0.66rem', fontWeight:500, letterSpacing:'0.1em', textTransform:'uppercase', color:'var(--color-muted)', marginBottom:'0.1rem' }}>{label}</p>
                  <p style={{ fontSize:'0.88rem', color:'var(--color-text)' }}>{value}</p>
                </div>
              </motion.a>
            ))}
          </motion.div>

          {/* Form */}
          <motion.div variants={fadeRight} initial="hidden" whileInView="visible" viewport={VP}>
            <form onSubmit={handleSubmit} style={{ display:'flex', flexDirection:'column', gap:'1rem' }}>
              {[
                { key:'name',    label:'Nome',     type:'text',  ph:'Seu nome completo' },
                { key:'email',   label:'Email',    type:'email', ph:'seu@email.com' },
              ].map(({ key, label, type, ph }) => (
                <div key={key} style={{ display:'flex', flexDirection:'column', gap:'0.4rem' }}>
                  <label style={{ fontSize:'0.68rem', fontWeight:500, letterSpacing:'0.1em', textTransform:'uppercase', color:'var(--color-muted)' }}>{label}</label>
                  <input
                    type={type} placeholder={ph} value={form[key]} onChange={set(key)} required
                    style={focusStyle(key)}
                    onFocus={() => setFocus(key)} onBlur={() => setFocus('')}
                  />
                </div>
              ))}

              <div style={{ display:'flex', flexDirection:'column', gap:'0.4rem' }}>
                <label style={{ fontSize:'0.68rem', fontWeight:500, letterSpacing:'0.1em', textTransform:'uppercase', color:'var(--color-muted)' }}>Mensagem</label>
                <textarea
                  placeholder="Olá José, gostaria de conversar sobre..."
                  value={form.message} onChange={set('message')} required rows={5}
                  style={{ ...focusStyle('message'), resize:'none' }}
                  onFocus={() => setFocus('message')} onBlur={() => setFocus('')}
                />
              </div>

              <motion.button
                type="submit"
                whileHover={{ y:-2, boxShadow:'0 0 38px rgba(59,127,255,0.45)' }}
                whileTap={{ scale:0.97 }}
                style={{
                  display:'flex', alignItems:'center', justifyContent:'center', gap:'0.5rem',
                  background: sent ? 'linear-gradient(135deg,#0f6e56,#1d9e75)' : 'linear-gradient(135deg,#3b7fff,#00cfff)',
                  color:'#fff', fontWeight:500, fontSize:'0.88rem',
                  padding:'0.95rem', borderRadius:10, border:'none', cursor:'none',
                  transition:'background 0.4s',
                }}
              >
                {sent ? <><CheckCircle size={16} /> Mensagem enviada!</> : <><Send size={16} /> Enviar mensagem</>}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
