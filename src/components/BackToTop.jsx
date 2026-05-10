import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUp } from 'lucide-react'

export default function BackToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const fn = () => setVisible(window.scrollY > 420)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 14 }}
          whileHover={{ y: -3, borderColor: 'var(--color-brand-blue)', color: 'var(--color-brand-cyan)' }}
          whileTap={{ scale: 0.94 }}
          style={{
            position: 'fixed', bottom: '2rem', right: '2rem', zIndex: 80,
            width: 44, height: 44, borderRadius: 10,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: 'var(--color-surface)',
            border: '1px solid var(--color-border3)',
            color: 'var(--color-text)', cursor: 'none',
          }}
          aria-label="Voltar ao topo"
        >
          <ArrowUp size={18} />
        </motion.button>
      )}
    </AnimatePresence>
  )
}
