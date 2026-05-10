import { personal } from '../data/index.js'

export default function Footer() {
  return (
    <footer style={{
      background: 'var(--color-surface)',
      borderTop: '1px solid var(--color-border)',
      position: 'relative', zIndex: 2,
    }}>
      <div style={{
        maxWidth: 1160, margin: '0 auto', padding: '1.8rem 2rem',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        flexWrap: 'wrap', gap: '1rem',
      }}>
        <span style={{ fontFamily:'var(--font-syne)', fontWeight:800, fontSize:'1rem', letterSpacing:'-0.02em', color:'var(--color-text)' }}>
          JE<span style={{ color:'var(--color-brand-cyan)' }}>.</span>
        </span>

        <p style={{ color:'var(--color-dim)', fontSize:'0.76rem', fontWeight:300 }}>
          © {new Date().getFullYear()} José Eduardo Araújo · Fortaleza, CE
        </p>

        <div style={{ display:'flex', gap:'1.4rem' }}>
          {[
            { label:'GitHub',   href: personal.github },
            { label:'LinkedIn', href: personal.linkedin },
            { label:'Email',    href:`mailto:${personal.email}` },
          ].map(({ label, href }) => (
            <a key={label} href={href} target="_blank" rel="noreferrer"
              style={{ color:'var(--color-dim)', fontSize:'0.76rem', textDecoration:'none', transition:'color 0.2s' }}
              onMouseEnter={(e) => e.currentTarget.style.color='var(--color-brand-cyan)'}
              onMouseLeave={(e) => e.currentTarget.style.color='var(--color-dim)'}
            >
              {label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
