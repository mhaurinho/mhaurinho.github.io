import { useEffect, useRef, useState } from 'react'
import { ANTERIORES, EXPERIENCIAS, FORMACAO, LINKS, PERFIL, PROJETOS, STACK, STATS } from '../data'

export function SectionHead({ num, title, kicker }) {
  return (
    <header className="sec-head reveal">
      <span className="sec-num">{num}</span>
      <h2 className="sec-title">{title}</h2>
      {kicker && <p className="sec-kicker">{kicker}</p>}
    </header>
  )
}

// Número que conta do zero quando aparece na tela
function CountUp({ value }) {
  const ref = useRef(null)
  const num = parseInt(value, 10)
  const suffix = value.replace(/^\d+/, '')
  const [n, setN] = useState(num >= 1000 ? num : 0)
  useEffect(() => {
    if (num >= 1000) return
    const el = ref.current
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const t0 = performance.now()
      const step = (t) => {
        const p = Math.min((t - t0) / 1200, 1)
        setN(Math.round(num * (1 - Math.pow(1 - p, 3))))
        if (p < 1) requestAnimationFrame(step)
      }
      requestAnimationFrame(step)
    })
    io.observe(el)
    return () => io.disconnect()
  }, [num])
  return <span ref={ref}>{n}{suffix}</span>
}

export function Perfil() {
  return (
    <section id="perfil" className="section" data-shape="1">
      <SectionHead num="01" title="Perfil" kicker="Dados, negócio e IA na mesma conversa." />
      <div className="perfil-grid">
        <div className="glass reveal perfil-main">
          <p className="perfil-resumo">{PERFIL.resumo}</p>
          <dl className="perfil-list">
            {PERFIL.itens.map(({ label, value }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="stats">
          {STATS.map(({ value, label }) => (
            <div key={label} className="glass stat reveal tilt">
              <strong><CountUp value={value} /></strong>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Experiencia() {
  return (
    <section id="experiencia" className="section" data-shape="2">
      <SectionHead num="02" title="Experiência" kicker="Trajetória prática — do comércio exterior à IA aplicada." />
      <ol className="timeline">
        {EXPERIENCIAS.map((x) => (
          <li key={x.empresa} className="tl-item reveal">
            <span className={`tl-node${x.atual ? ' live' : ''}`} />
            <article className="glass tl-card tilt">
              <header>
                <div>
                  <h3>{x.cargo}</h3>
                  <p className="tl-company">{x.empresa}</p>
                </div>
                <div className="tl-meta">
                  <span className="mono">{x.periodo}</span>
                  <span>{x.local}</span>
                </div>
              </header>
              <ul>
                {x.pontos.map((p) => <li key={p}>{p}</li>)}
              </ul>
              <div className="chips">
                {x.tags.map((t) => <span key={t} className="chip">{t}</span>)}
              </div>
            </article>
          </li>
        ))}
        <li className="tl-item reveal">
          <span className="tl-node dim" />
          <div className="glass tl-card tl-prev">
            <h3>Experiências anteriores</h3>
            <div className="prev-grid">
              {ANTERIORES.map((a) => (
                <div key={a.empresa}>
                  <strong>{a.empresa}</strong>
                  <span>{a.cargo}</span>
                  <span className="mono">{a.periodo}</span>
                </div>
              ))}
            </div>
          </div>
        </li>
      </ol>
      <div className="center reveal">
        <a className="btn btn-ghost" href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">
          Ver perfil completo no LinkedIn ↗
        </a>
      </div>
    </section>
  )
}

export function Stack() {
  return (
    <section id="stack" className="section" data-shape="3">
      <SectionHead num="03" title="Stack" kicker="Ferramentas que uso para ir do dado bruto à decisão." />
      <div className="stack-grid">
        {STACK.map(({ grupo, icon, itens }) => (
          <div key={grupo} className="glass stack-card reveal tilt">
            <h3><span className="stack-icon">{icon}</span>{grupo}</h3>
            <div className="chips">
              {itens.map((t) => <span key={t} className="chip">{t}</span>)}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export function Projetos() {
  return (
    <section id="projetos" className="section" data-shape="4">
      <SectionHead num="04" title="Projetos" kicker="Experimentos e entregas com dados, IA e Web3." />
      <div className="proj-grid">
        {PROJETOS.map((p, i) => (
          <article key={p.titulo} className="glass proj-card reveal tilt">
            <span className="proj-idx mono">/{String(i + 1).padStart(2, '0')}</span>
            <h3>{p.titulo}</h3>
            <p>{p.desc}</p>
            <div className="chips">
              {p.tags.map((t) => <span key={t} className="chip">{t}</span>)}
            </div>
            {(p.link || p.repo) && (
              <div className="proj-links">
                {p.link && <a href={p.link} target="_blank" rel="noopener noreferrer">Ver online ↗</a>}
                {p.repo && <a href={p.repo} target="_blank" rel="noopener noreferrer">Código ↗</a>}
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  )
}

export function Formacao() {
  return (
    <section id="formacao" className="section" data-shape="6">
      <SectionHead num="06" title="Formação" kicker="Base em gestão, especialização em dados e IA." />
      <div className="edu-grid">
        {FORMACAO.map((f) => (
          <div key={f.curso} className="glass edu-card reveal tilt">
            <span className="edu-nivel mono">{f.nivel}</span>
            <h3>{f.sigla}</h3>
            <p>{f.curso}</p>
            <span className="edu-ano mono">{f.ano}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

export function Contato() {
  return (
    <section id="contato" className="section contato" data-shape="7">
      <div className="glass contato-box reveal">
        <span className="sec-num">07</span>
        <h2 className="contato-title">Vamos construir algo<br /><span className="grad">com dados e IA?</span></h2>
        <p>Aberto a oportunidades, colaborações e conversas sobre BI, automação e agentes de IA.</p>
        <div className="hero-btns">
          <a className="btn btn-primary" href={`mailto:${LINKS.email}`}>{LINKS.email}</a>
          <a className="btn btn-ghost" href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
          <a className="btn btn-ghost" href={LINKS.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
        </div>
        <div className="contato-cv">
          <a href={LINKS.cv} download="CV_Mauro_Andrade.pdf">↓ Currículo em português (PDF)</a>
          <a href={LINKS.cvEn} download="CV_Mauro_Andrade_EN.pdf">↓ Resume in English (PDF)</a>
        </div>
      </div>
    </section>
  )
}
