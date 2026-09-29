import { useEffect, useState } from 'react'
import { LINKS } from '../data'
import { SectionHead } from './Sections'

const USER = 'mhaurinho'
const HIDE = new Set(['mhaurinho', 'sb1-61d5qz'])
const DESC = {
  stellar: 'ReciclaChain — smart city na blockchain Stellar (Stellar Starbase Hackathon).',
  maurolpx: 'Primeira versão do meu portfólio.',
}
const LANG_COLOR = { TypeScript: '#3178c6', JavaScript: '#f1e05a', Python: '#3572A5', HTML: '#e34c26', CSS: '#663399' }

const fmt = (iso) => new Date(iso).toLocaleDateString('pt-BR', { month: 'short', year: 'numeric' })

// Repositórios buscados ao vivo na API pública do GitHub
export default function GitHub() {
  const [repos, setRepos] = useState(null)
  const [err, setErr] = useState(false)

  useEffect(() => {
    fetch(`https://api.github.com/users/${USER}/repos?per_page=100&sort=updated`)
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((data) => setRepos(data.filter((r) => !r.fork && !HIDE.has(r.name)).slice(0, 6)))
      .catch(() => setErr(true))
  }, [])

  return (
    <section id="github" className="section" data-shape="5">
      <SectionHead num="05" title="GitHub" kicker="Código, tarefas e projetos em andamento — ao vivo." />

      <div className="gh-actions reveal">
        <a className="gh-action glass tilt" href={LINKS.github} target="_blank" rel="noopener noreferrer">
          <strong>@{USER}</strong><span>Perfil no GitHub ↗</span>
        </a>
        <a className="gh-action glass tilt" href={LINKS.githubProjects} target="_blank" rel="noopener noreferrer">
          <strong>Projects</strong><span>Quadro de tarefas ↗</span>
        </a>
        <a className="gh-action glass tilt" href={LINKS.githubRepos} target="_blank" rel="noopener noreferrer">
          <strong>Repositórios</strong><span>Todo o código ↗</span>
        </a>
      </div>

      <div className="glass gh-chart reveal">
        <img
          src={`https://ghchart.rshah.org/00c97b/${USER}`}
          alt={`Gráfico de contribuições de ${USER} no GitHub`}
          loading="lazy"
          onError={(e) => { e.currentTarget.parentElement.style.display = 'none' }}
        />
      </div>

      <div className="repo-grid">
        {repos === null && !err && [0, 1, 2].map((i) => <div key={i} className="glass repo-card skeleton" />)}
        {err && (
          <p className="gh-err">Não foi possível carregar os repositórios agora. <a href={LINKS.githubRepos}>Ver no GitHub ↗</a></p>
        )}
        {repos?.map((r) => (
          <a key={r.id} className="glass repo-card tilt" href={r.html_url} target="_blank" rel="noopener noreferrer">
            <h3>{r.name}</h3>
            <p>{r.description || DESC[r.name] || 'Repositório em desenvolvimento.'}</p>
            <footer>
              {r.language && (
                <span><i className="lang-dot" style={{ background: LANG_COLOR[r.language] || '#00ff9c' }} />{r.language}</span>
              )}
              {r.has_pages && <span className="chip">Pages</span>}
              <span className="mono">{fmt(r.pushed_at)}</span>
            </footer>
          </a>
        ))}
      </div>
    </section>
  )
}
