import './App.css'
import Navbar    from './components/Navbar'
import Hero      from './components/Hero'
import Sobre     from './components/Sobre'
import Formacao  from './components/Formacao'
import Stack     from './components/Stack'
import Projetos  from './components/Projetos'
import Contato   from './components/Contato'

export default function App() {
  return (
    <div className="app">
      <div className="scanlines" />
      <Navbar />
      <Hero />
      <Sobre />
      <Formacao />
      <Stack />
      <Projetos />
      <Contato />
      <footer className="app-footer">
        <p className="footer-quote">
          "You take the blue pill — the story ends. You take the red pill —<br />
          you stay in Wonderland, and I show you how deep the rabbit hole goes."
        </p>
        <p className="footer-author">— Morpheus, <em>The Matrix</em> (1999)</p>
        <p className="footer-copy">© 2026 Mauro Andrade · mhaurinho.github.io</p>
      </footer>
    </div>
  )
}
