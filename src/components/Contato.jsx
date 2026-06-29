import './Contato.css'

const links = [
  { label: '[LI] LinkedIn',  href: 'https://www.linkedin.com/in/mauro-andrade-5a782147', external: true },
  { label: '[GH] GitHub',    href: 'https://github.com/mhaurinho',                       external: true },
  { label: '[✉] E-mail',     href: 'mailto:powerbiestrategico@jspecas.com.br',           external: false },
]

export default function Contato() {
  return (
    <section id="contato" className="section">
      <div className="section-box contato-box reveal">
        <h2 className="section-title">[ 05 ] CONTATO</h2>

        <div className="contato-cv">
          <a className="btn-cv" href="/cv.pdf" download>
            📄 BAIXAR CURRÍCULO
          </a>
        </div>

        <div className="contato-links">
          {links.map(({ label, href, external }) => (
            <a
              key={label}
              href={href}
              className="contato-link"
              {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            >
              {label}
            </a>
          ))}
        </div>

        <p className="contato-status">&gt; SISTEMA ONLINE — AGUARDANDO CONEXÃO...</p>
      </div>
    </section>
  )
}
