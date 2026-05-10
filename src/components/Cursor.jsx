import { useEffect, useRef, useState } from 'react'

export default function Cursor() {
  const dotRef  = useRef(null)
  const ringRef = useRef(null)
  const mouse   = useRef({ x: 0, y: 0 })
  const ring    = useRef({ x: 0, y: 0 })
  const raf     = useRef(null)
  const [big, setBig] = useState(false)

  useEffect(() => {
    const dot  = dotRef.current
    const rng  = ringRef.current
    if (!dot || !rng) return

    const onMove = (e) => {
      mouse.current = { x: e.clientX, y: e.clientY }
      dot.style.left = e.clientX + 'px'
      dot.style.top  = e.clientY + 'px'
    }

    const loop = () => {
      ring.current.x += (mouse.current.x - ring.current.x) * 0.13
      ring.current.y += (mouse.current.y - ring.current.y) * 0.13
      rng.style.left = Math.round(ring.current.x) + 'px'
      rng.style.top  = Math.round(ring.current.y) + 'px'
      raf.current = requestAnimationFrame(loop)
    }

    const onEnter = () => setBig(true)
    const onLeave = () => setBig(false)

    const attach = () => {
      document.querySelectorAll('a, button, [data-hover]').forEach((el) => {
        el.addEventListener('mouseenter', onEnter)
        el.addEventListener('mouseleave', onLeave)
      })
    }

    document.addEventListener('mousemove', onMove)
    raf.current = requestAnimationFrame(loop)
    // slight delay so dynamic elements are mounted
    const t = setTimeout(attach, 600)

    return () => {
      document.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(raf.current)
      clearTimeout(t)
    }
  }, [])

  return (
    <>
      <div ref={dotRef}  className={`c-dot  ${big ? 'big' : ''}`} />
      <div ref={ringRef} className={`c-ring ${big ? 'big' : ''}`} />
    </>
  )
}
