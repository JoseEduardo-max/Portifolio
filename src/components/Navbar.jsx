import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const LINKS = [
  { id: 'about',      label: 'Sobre' },
  { id: 'skills',     label: 'Skills' },
  { id: 'experience', label: 'Experiência' },
  { id: 'projects',   label: 'Projetos' },
  { id: 'education',  label: 'Educação' },
  { id: 'contact',    label: 'Contato' },
]

function scrollTo(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [active,   setActive]   = useState('')
  const [open,     setOpen]     = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // scroll-spy
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id) })
      },
      { rootMargin: '-20% 0px -65% 0px' }
    )
    LINKS.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) obs.observe(el)
    })
    return () => obs.disconnect()
  }, [])

  const handleLink = (id) => { scrollTo(id); setOpen(false) }

  return (
    <>
      <motion.nav
        className="fixed top-0 left-0 right-0 z-50 border-b"
        animate={scrolled
          ? { backgroundColor: 'rgba(3,3,8,0.88)', backdropFilter: 'blur(22px)', borderColor: 'rgba(255,255,255,0.06)' }
          : { backgroundColor: 'rgba(3,3,8,0)',    backdropFilter: 'blur(0px)',  borderColor: 'rgba(255,255,255,0)' }}
        transition={{ duration: 0.35 }}
        style={{ padding: '1rem 3rem' }}
      >
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          {/* Logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            style={{ fontFamily: 'var(--font-syne)', fontWeight: 800, fontSize: '1.1rem', letterSpacing: '-0.03em', color: 'var(--color-text)', background: 'none', border: 'none', cursor: 'none' }}
          >
            JE<span style={{ color: 'var(--color-brand-cyan)' }}>.</span>
          </button>

          {/* Desktop links */}
          <ul style={{ display: 'flex', gap: '2.4rem', listStyle: 'none', margin: 0 }} className="hidden-mobile">
            {LINKS.map(({ id, label }) => (
              <li key={id}>
                <button
                  onClick={() => handleLink(id)}
                  style={{
                    background: 'none', border: 'none', cursor: 'none',
                    fontSize: '0.75rem', fontWeight: 500, letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    color: active === id ? 'var(--color-brand-cyan)' : 'var(--color-muted)',
                    transition: 'color 0.2s',
                  }}
                  onMouseEnter={(e) => { if (active !== id) e.currentTarget.style.color = 'var(--color-text)' }}
                  onMouseLeave={(e) => { if (active !== id) e.currentTarget.style.color = 'var(--color-muted)' }}
                >
                  {label}
                </button>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <motion.button
            onClick={() => handleLink('contact')}
            className="hidden-mobile"
            style={{
              background: 'none', cursor: 'none',
              border: '1px solid var(--color-border3)',
              borderRadius: 7, padding: '0.45rem 1.2rem',
              fontSize: '0.75rem', fontWeight: 500,
              letterSpacing: '0.08em', textTransform: 'uppercase',
              color: 'var(--color-text)', transition: 'all 0.2s',
            }}
            whileHover={{ backgroundColor: 'var(--color-brand-blue)', borderColor: 'var(--color-brand-blue)', boxShadow: '0 0 20px rgba(59,127,255,0.35)' }}
          >
            Contratar
          </motion.button>

          {/* Burger */}
          <button
            onClick={() => setOpen((v) => !v)}
            className="show-mobile"
            style={{ background: 'none', border: 'none', cursor: 'none', color: 'var(--color-text)' }}
            aria-label="Menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            style={{
              position: 'fixed', inset: 0, zIndex: 49,
              background: 'rgba(3,3,8,0.97)', backdropFilter: 'blur(24px)',
              display: 'flex', flexDirection: 'column',
              alignItems: 'center', justifyContent: 'center', gap: '2rem',
            }}
          >
            {LINKS.map(({ id, label }, i) => (
              <motion.button
                key={id}
                onClick={() => handleLink(id)}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  background: 'none', border: 'none', cursor: 'none',
                  fontFamily: 'var(--font-syne)', fontWeight: 700, fontSize: '2rem',
                  color: 'var(--color-text)',
                }}
                whileHover={{ color: 'var(--color-brand-cyan)' }}
              >
                {label}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 768px) { .hidden-mobile { display: none !important; } }
        @media (min-width: 769px) { .show-mobile   { display: none !important; } }
      `}</style>
    </>
  )
}
