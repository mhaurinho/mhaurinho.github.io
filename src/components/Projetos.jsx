import './Projetos.css'

const projects = [
  {
    num:   '// 01',
    title: 'AI Agent Orchestrator',
    desc:  'Pipeline multi-agente para automação de relatórios BI com LLMs e orquestração CrewAI aplicada a processos de negócio.',
    tags:  ['Python', 'CrewAI', 'LangChain', 'OpenAI'],
  },
  {
    num:   '// 02',
    title: 'Power BI + LLM',
    desc:  'Dashboard inteligente com análise em linguagem natural e geração automática de insights acionáveis por IA generativa.',
    tags:  ['Power BI', 'Python', 'OpenAI API'],
  },
  {
    num:   '// 03',
    title: 'RAG Document Pipeline',
    desc:  'Sistema corporativo de Q&A sobre documentos com extração, indexação semântica e busca por embeddings via FAISS.',
    tags:  ['LangChain', 'FAISS', 'Claude API', 'RAG'],
  },
]

export default function Projetos() {
  return (
    <section id="projetos" className="section">
      <div className="section-box reveal">
        <h2 className="section-title">[ 04 ] PROJETOS</h2>
        <div className="proj-grid">
          {projects.map(({ num, title, desc, tags }) => (
            <div key={title} className="card proj-card">
              <p className="proj-num">{num}</p>
              <h3 className="proj-title">{title}</h3>
              <p className="proj-desc">{desc}</p>
              <div className="proj-tags">
                {tags.map(t => (
                  <span key={t} className="proj-tag">{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
