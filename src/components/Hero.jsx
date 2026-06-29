import { useEffect, useRef, useState } from 'react'
import './Hero.css'

const CHARS = 'ｦｧｨｩｪｫｬｭｮｯｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜﾝ0123456789'
const FS    = 14

const ROLES = [
  'DATA SCIENTIST',
  'BI ANALYST',
  'PROMPT ENGINEER',
  'LLM ARCHITECT',
  'INNOVATION AMBASSADOR',
]

export default function Hero() {
  const canvasRef           = useRef(null)
  const dropsRef            = useRef([])
  const [typed, setTyped]   = useState('')
  const [rIdx,  setRIdx]    = useState(0)
  const [del,   setDel]     = useState(false)

  /* ── Matrix rain ── */
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animId

    const init = () => {
      canvas.width  = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
      const cols    = Math.floor(canvas.width / FS)
      dropsRef.current = Array.from({ length: cols }, () =>
        Math.random() * -(canvas.height / FS)
      )
    }

    const draw = () => {
      ctx.fillStyle = 'rgba(0,0,0,0.05)'
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      ctx.font = `${FS}px "Courier New"`

      dropsRef.current.forEach((drop, i) => {
        const char = CHARS[Math.floor(Math.random() * CHARS.length)]
        const x    = i * FS
        const y    = Math.floor(drop) * FS

        if (y >= 0 && y < canvas.height) {
          ctx.fillStyle = '#EEFFEE'
          ctx.fillText(char, x, y)
          if (y - FS >= 0) {
            ctx.fillStyle = '#00FF41'
            ctx.fillText(CHARS[Math.floor(Math.random() * CHARS.length)], x, y - FS)
          }
        }

        dropsRef.current[i] += 0.55
        if (dropsRef.current[i] * FS > canvas.height && Math.random() > 0.974)
          dropsRef.current[i] = 0
      })

      animId = requestAnimationFrame(draw)
    }

    init()
    draw()

    let resizeT
    const onResize = () => { clearTimeout(resizeT); resizeT = setTimeout(init, 200) }
    window.addEventListener('resize', onResize)

    return () => { cancelAnimationFrame(animId); window.removeEventListener('resize', onResize) }
  }, [])

  /* ── Typing effect ── */
  useEffect(() => {
    const cur = ROLES[rIdx]
    const ms  = del ? 50 : 88
    const id  = setTimeout(() => {
      if (!del) {
        const next = cur.slice(0, typed.length + 1)
        setTyped(next)
        if (next.length === cur.length) setTimeout(() => setDel(true), 1900)
      } else {
        const next = cur.slice(0, typed.length - 1)
        setTyped(next)
        if (next.length === 0) {
          setDel(false)
          setRIdx(r => (r + 1) % ROLES.length)
        }
      }
    }, ms)
    return () => clearTimeout(id)
  }, [typed, rIdx, del])

  return (
    <section id="hero" className="hero">
      <canvas ref={canvasRef} className="hero-canvas" />
      <div className="hero-overlay" />

      <div className="hero-content">
        <p className="hero-pre">// 1999 //</p>
        <h1 className="hero-matrix">THE MATRIX</h1>
        <h2 className="hero-name">MAURO ANDRADE</h2>

        <div className="hero-role">
          <span>{typed}</span>
          <span className="hero-cursor">█</span>
        </div>

        <p className="hero-loc">&gt; GOIÂNIA, GO — BRASIL</p>

        <div className="hero-btns">
          <button
            className="btn-main"
            onClick={() => document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' })}
          >
            &gt; CONECTAR
          </button>
          <a className="btn-ghost" href="/cv.pdf" download>
            &gt; BAIXAR CV
          </a>
        </div>

        <p className="hero-scroll">▼</p>
      </div>
    </section>
  )
}
