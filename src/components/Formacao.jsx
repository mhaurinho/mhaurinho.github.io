import './Formacao.css'

const universities = [
  {
    sigla:  'UEG',
    nome:   'Universidade Estadual de Goiás',
    curso:  'Tecnologia & Gestão',
    nivel:  'GRADUAÇÃO',
  },
  {
    sigla:  'IFMG',
    nome:   'Instituto Federal de Minas Gerais',
    curso:  'Tecnologia e Inovação',
    nivel:  'TÉCNICO / SUPERIOR',
  },
  {
    sigla:  'IFMT',
    nome:   'Instituto Federal de Mato Grosso',
    curso:  'Agronegócio',
    nivel:  'TÉCNICO / SUPERIOR',
  },
  {
    sigla:  'USP ESALQ',
    nome:   'Escola Superior de Agricultura Luiz de Queiroz',
    curso:  'Data Science, Analytics e IA',
    nivel:  'ESPECIALIZAÇÃO / MBA',
  },
]

export default function Formacao() {
  return (
    <section id="formacao" className="section">
      <div className="section-box reveal">
        <h2 className="section-title">[ 02 ] FORMAÇÃO ACADÊMICA</h2>
        <div className="edu-grid">
          {universities.map(({ sigla, nome, curso, nivel }) => (
            <div key={sigla} className="card edu-card">
              <span className="edu-nivel">{nivel}</span>
              <h3 className="edu-sigla">{sigla}</h3>
              <p className="edu-nome">{nome}</p>
              <p className="edu-curso">{curso}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
