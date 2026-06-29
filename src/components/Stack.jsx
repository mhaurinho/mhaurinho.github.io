import './Stack.css'

const groups = [
  {
    label: '▌ DADOS & ANALYTICS',
    tags:  ['Python', 'SQL', 'Power BI', 'Pandas', 'NumPy', 'Scikit-learn', 'Jupyter', 'SAP'],
  },
  {
    label: '▌ INTELIGÊNCIA ARTIFICIAL & LLMs',
    tags:  ['OpenAI', 'Claude API', 'LangChain', 'LangGraph', 'CrewAI', 'AutoGen', 'RAG Pipelines', 'FAISS', 'Embeddings'],
  },
  {
    label: '▌ AUTOMAÇÃO & ENGENHARIA DE PROMPTS',
    tags:  ['Prompt Engineering', 'n8n', 'Make.com', 'GitHub Actions', 'Multi-Agent Systems', 'LLMOps'],
  },
]

export default function Stack() {
  return (
    <section id="stack" className="section">
      <div className="section-box reveal">
        <h2 className="section-title">[ 03 ] STACK</h2>
        {groups.map(({ label, tags }) => (
          <div key={label} className="stack-group">
            <p className="stack-group-label">{label}</p>
            <div className="stack-tags">
              {tags.map(t => (
                <span key={t} className="tag">{t}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
