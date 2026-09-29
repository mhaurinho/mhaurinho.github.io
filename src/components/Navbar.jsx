import { useEffect, useState } from 'react'
import { LINKS } from '../data'

const links = [
  { id: 'perfil', label: 'Perfil' },
  { id: 'experiencia', label: 'Experiência' },
  { id: 'stack', label: 'Stack' },
  { id: 'projetos', label: 'Projetos' },
  { id: 'github', label: 'GitHub' },
  { id: 'formacao', label: 'Formação' },
  { id: 'contato', label: 'Contato' },
]

export default function Navbar() {
  const [progress, setProgress] = useState(0)
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? window.scrollY / max : 0)
      const mid = window.innerHeight * 0.4
      let cur = ''
      links.forEach(({ id }) => {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top < mid) cur = id
      })
      setActive(cur)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <nav className="navbar">
      <div className="nav-progress" style={{ transform: `scaleX(${progress})` }} />
      <button className="nav-brand" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
        <span className="nav-dot" /> mhaurinho<span className="accent">_</span>
      </button>
      <div className="nav-links">
        {links.map(({ id, label }) => (
          <button key={id} className={`nav-link${active === id ? ' active' : ''}`} onClick={() => go(id)}>
            {label}
          </button>
        ))}
      </div>
      <a className="nav-cv" href={LINKS.cv} download="CV_Mauro_Andrade.pdf">CV ↓</a>
    </nav>
  )
}
