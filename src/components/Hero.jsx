import { useEffect, useState } from 'react'
import { LINKS, ROLES } from '../data'

const GLYPHS = 'ｱｲｳｴｵｶｷｸｹｺ0123456789#$%&@<>/'

// Nome que "decodifica" letra a letra ao carregar
function Scramble({ text }) {
  const [out, setOut] = useState(text.replace(/\S/g, ' '))
  useEffect(() => {
    let frame = 0
    const id = setInterval(() => {
      frame++
      setOut(
        text
          .split('')
          .map((c, i) => (c === ' ' || frame > i * 2.2 + 8 ? c : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
          .join(''),
      )
      if (frame > text.length * 2.2 + 10) clearInterval(id)
    }, 40)
    return () => clearInterval(id)
  }, [text])
  return <>{out}</>
}

export default function Hero() {
  const [typed, setTyped] = useState('')
  const [rIdx, setRIdx] = useState(0)
  const [del, setDel] = useState(false)

  useEffect(() => {
    const cur = ROLES[rIdx]
    const id = setTimeout(() => {
      if (!del) {
        const next = cur.slice(0, typed.length + 1)
        setTyped(next)
        if (next === cur) setTimeout(() => setDel(true), 1800)
      } else {
        const next = cur.slice(0, typed.length - 1)
        setTyped(next)
        if (!next) {
          setDel(false)
          setRIdx((r) => (r + 1) % ROLES.length)
        }
      }
    }, del ? 40 : 80)
    return () => clearTimeout(id)
  }, [typed, rIdx, del])

  return (
    <section id="hero" className="hero" data-shape="0">
      <div className="hero-content">
        <p className="eyebrow"><span className="pulse" /> Disponível para novos desafios · Goiânia, GO</p>
        <h1 className="hero-name">
          <span className="hero-first"><Scramble text="MAURO" /></span>
          <span className="hero-last"><Scramble text="ANDRADE" /></span>
        </h1>
        <div className="hero-role">
          <span className="mono">&gt;</span> {typed}<span className="hero-cursor">▍</span>
        </div>
        <p className="hero-sub">
          Transformo dados dispersos em decisões — BI, automação e IA aplicada a operações comerciais e supply chain.
        </p>
        <div className="hero-btns">
          <a className="btn btn-primary" href={LINKS.cv} download="CV_Mauro_Andrade.pdf">Baixar CV (PT)</a>
          <a className="btn btn-ghost" href={LINKS.cvEn} download="CV_Mauro_Andrade_EN.pdf">Resume (EN)</a>
          <a className="btn btn-icon" href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">in</a>
          <a className="btn btn-icon" href={LINKS.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">GH</a>
        </div>
      </div>
      <button className="hero-scroll" onClick={() => document.getElementById('perfil')?.scrollIntoView({ behavior: 'smooth' })}>
        <span>role para explorar</span>
        <i />
      </button>
    </section>
  )
}
