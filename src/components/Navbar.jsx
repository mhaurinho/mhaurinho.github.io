import './Navbar.css'

const links = [
  { id: 'sobre',    label: 'PERFIL'   },
  { id: 'formacao', label: 'FORMAÇÃO' },
  { id: 'stack',    label: 'STACK'    },
  { id: 'projetos', label: 'PROJETOS' },
  { id: 'contato',  label: 'CONTATO'  },
]

export default function Navbar() {
  const scrollTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <nav className="navbar">
      <button className="nav-brand" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
        &gt; mhaurinho_
      </button>
      <div className="nav-links">
        {links.map(({ id, label }) => (
          <button key={id} className="nav-link" onClick={() => scrollTo(id)}>
            {label}
          </button>
        ))}
      </div>
    </nav>
  )
}
