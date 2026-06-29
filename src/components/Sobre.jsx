import './Sobre.css'

const info = [
  { label: 'NOME',        value: 'Mauro Andrade' },
  { label: 'ALIAS',       value: 'mhaurinho' },
  { label: 'LOCALIZAÇÃO', value: 'Goiânia, GO — Brasil' },
  { label: 'ROLE',        value: 'Data Scientist & BI Analyst' },
  { label: 'ESPECIALIDADE', value: 'Agentes IA · Prompt Eng · Analytics' },
  { label: 'EMBAIXADOR',  value: 'SCTI Goiás — Inovação' },
  { label: 'BUSCANDO',    value: 'Colaborações de impacto com IA e dados' },
  { label: 'STATUS',      value: 'ONLINE ▓▓▓▓▓▓▓▓▓▓ 100%', highlight: true },
]

export default function Sobre() {
  return (
    <section id="sobre" className="section">
      <div className="section-box sobre-box reveal">
        <h2 className="section-title">[ 01 ] PERFIL</h2>
        <div className="sobre-grid">
          {info.map(({ label, value, highlight }) => (
            <div key={label} className="sobre-item">
              <p className="sobre-label">{label}</p>
              <p className={`sobre-value${highlight ? ' sobre-online' : ''}`}>{value}</p>
            </div>
          ))}
        </div>
        <blockquote className="sobre-quote">
          "A tecnologia é a ferramenta. As pessoas são o propósito."
        </blockquote>
      </div>
    </section>
  )
}
