import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function LoadingScreen({ onDone }) {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => {
      setVisible(false)
      setTimeout(onDone, 700)
    }, 1900)
    return () => clearTimeout(t)
  }, [onDone])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          style={{
            position: 'fixed', inset: 0, zIndex: 10000,
            background: 'var(--color-black)',
            display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center', gap: '1.4rem',
          }}
        >
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            style={{ fontFamily:'var(--font-syne)', fontWeight:800, fontSize:'2.8rem', letterSpacing:'-0.05em', color:'var(--color-text)' }}
          >
            JE<span style={{ color:'var(--color-brand-cyan)' }}>.</span>
          </motion.p>

          {/* Bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            style={{ width:180, height:1, background:'var(--color-border3)', borderRadius:1, overflow:'hidden' }}
          >
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: '100%' }}
              transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
              style={{ height:'100%', background:'linear-gradient(90deg,#3b7fff,#00cfff)', borderRadius:1 }}
            />
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            style={{ color:'var(--color-dim)', fontSize:'0.66rem', letterSpacing:'0.16em', textTransform:'uppercase' }}
          >
            Carregando portfólio
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
