import { useEffect } from 'react'
import './App.css'
import Scene from './three/Scene'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import GitHub from './components/GitHub'
import { Contato, Experiencia, Formacao, Perfil, Projetos, Stack } from './components/Sections'

// Elementos .reveal entram suavemente ao aparecer na tela
function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && (e.target.classList.add('in'), io.unobserve(e.target))),
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

// Cartões .tilt inclinam em 3D seguindo o cursor
function useTilt() {
  useEffect(() => {
    if (!window.matchMedia('(hover: hover)').matches) return
    let cur = null
    const reset = (el) => el && (el.style.transform = '', el.style.removeProperty('--mx'), el.style.removeProperty('--my'))
    const onMove = (e) => {
      const el = e.target.closest?.('.tilt')
      if (el !== cur) { reset(cur); cur = el }
      if (!el) return
      const r = el.getBoundingClientRect()
      const x = (e.clientX - r.left) / r.width
      const y = (e.clientY - r.top) / r.height
      el.style.transform = `perspective(900px) rotateX(${(0.5 - y) * 7}deg) rotateY(${(x - 0.5) * 9}deg) translateZ(0)`
      el.style.setProperty('--mx', `${x * 100}%`)
      el.style.setProperty('--my', `${y * 100}%`)
    }
    document.addEventListener('pointermove', onMove)
    return () => document.removeEventListener('pointermove', onMove)
  }, [])
}

export default function App() {
  useReveal()
  useTilt()

  return (
    <>
      <Scene />
      <div className="vignette" />
      <Navbar />
      <main>
        <Hero />
        <Perfil />
        <Experiencia />
        <Stack />
        <Projetos />
        <GitHub />
        <Formacao />
        <Contato />
      </main>
      <footer className="footer">
        <p className="mono">"There is a difference between knowing the path and walking the path." — Morpheus</p>
        <p>© 2026 Mauro Andrade · Feito com React, Three.js & WebGL</p>
      </footer>
    </>
  )
}
