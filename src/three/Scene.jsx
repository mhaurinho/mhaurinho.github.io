import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { buildShapes, SHAPES } from './shapes'
import { vertexShader, fragmentShader } from './shaders'

// Canvas WebGL fixo atrás de toda a página.
// Cada <section data-shape> faz as partículas assumirem uma nova forma.
export default function Scene() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const mobile = window.matchMedia('(max-width: 720px)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let renderer
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: 'high-performance' })
    } catch {
      canvas.style.display = 'none'
      return
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 100)

    /* ── partículas principais ── */
    const N = mobile ? 6000 : 14000
    const shapes = buildShapes(N)
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(shapes[0], 3))
    for (let k = 1; k < SHAPES.length; k++) geo.setAttribute(`s${k}`, new THREE.BufferAttribute(shapes[k], 3))
    const rnd = new Float32Array(N)
    for (let i = 0; i < N; i++) rnd[i] = Math.random()
    geo.setAttribute('aRnd', new THREE.BufferAttribute(rnd, 1))

    const uniforms = {
      uTime:    { value: 0 },
      uMorph:   { value: 0 },
      uScatter: { value: 0 },
      uSize:    { value: mobile ? 55 : 48 },
      uPixel:   { value: renderer.getPixelRatio() },
      uMouse:   { value: new THREE.Vector3(99, 99, 0) },
      uColorA:  { value: new THREE.Color('#00ff9c') },
      uColorB:  { value: new THREE.Color('#19c6ff') },
      uColorC:  { value: new THREE.Color('#ffffff') },
    }
    const material = new THREE.ShaderMaterial({
      vertexShader, fragmentShader, uniforms,
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    })
    const group = new THREE.Group()
    group.add(new THREE.Points(geo, material))
    scene.add(group)

    /* ── poeira estelar ao fundo ── */
    const S = mobile ? 700 : 1800
    const starPos = new Float32Array(S * 3)
    for (let i = 0; i < S; i++) {
      const R = 14 + Math.random() * 30
      const th = Math.random() * Math.PI * 2
      const ph = Math.acos(2 * Math.random() - 1)
      starPos.set([R * Math.sin(ph) * Math.cos(th), R * Math.cos(ph), R * Math.sin(ph) * Math.sin(th)], i * 3)
    }
    const starGeo = new THREE.BufferGeometry()
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3))
    const starMat = new THREE.PointsMaterial({ color: '#4dffc0', size: 0.07, transparent: true, opacity: 0.55, depthWrite: false })
    const stars = new THREE.Points(starGeo, starMat)
    scene.add(stars)

    /* ── tamanho ── */
    const resize = () => {
      const w = window.innerWidth
      const h = window.innerHeight
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      camera.position.z = w < 720 ? 10.5 : 7.5
      camera.updateProjectionMatrix()
    }
    resize()
    window.addEventListener('resize', resize)

    /* ── mouse ── */
    const mouse = new THREE.Vector2(0, 0)
    const mouseSmooth = new THREE.Vector2(0, 0)
    let mouseActive = false
    const onMove = (e) => {
      mouse.set((e.clientX / window.innerWidth) * 2 - 1, -(e.clientY / window.innerHeight) * 2 + 1)
      mouseActive = true
    }
    const onLeave = () => { mouseActive = false }
    window.addEventListener('pointermove', onMove)
    document.addEventListener('pointerleave', onLeave)

    /* ── scroll -> forma ── */
    const sections = () => [...document.querySelectorAll('[data-shape]')]
    const targetMorph = () => {
      const list = sections()
      const mid = window.innerHeight * 0.5
      let m = 0
      list.forEach((el, i) => {
        const rect = el.getBoundingClientRect()
        const p = (mid - rect.top) / Math.max(rect.height, 1)
        if (p >= 0) m = i + Math.min(Math.max((p - 0.6) / 0.4, 0), 1)
      })
      return Math.min(m, SHAPES.length - 1)
    }

    let lastY = window.scrollY
    let scatter = 0
    const clock = new THREE.Clock()
    const ray = new THREE.Vector3()
    let raf

    const tick = () => {
      const dt = Math.min(clock.getDelta(), 0.05)
      const t = clock.elapsedTime
      uniforms.uTime.value = reduced ? t * 0.3 : t

      uniforms.uMorph.value += (targetMorph() - uniforms.uMorph.value) * Math.min(dt * 3.2, 1)

      const vel = Math.abs(window.scrollY - lastY)
      lastY = window.scrollY
      scatter += (Math.min(vel / 90, 1) * (reduced ? 0 : 0.5) - scatter) * Math.min(dt * 5, 1)
      uniforms.uScatter.value = scatter

      mouseSmooth.lerp(mouse, Math.min(dt * 4, 1))
      if (mouseActive) {
        ray.set(mouseSmooth.x, mouseSmooth.y, 0.5).unproject(camera).sub(camera.position).normalize()
        const dist = -camera.position.z / ray.z
        uniforms.uMouse.value.copy(camera.position).addScaledVector(ray, dist)
      } else {
        uniforms.uMouse.value.set(99, 99, 0)
      }

      group.rotation.y = Math.sin(t * 0.18) * 0.55 + mouseSmooth.x * 0.35
      group.rotation.x = Math.sin(t * 0.13) * 0.12 - mouseSmooth.y * 0.2
      stars.rotation.y = t * 0.01

      renderer.render(scene, camera)
      raf = requestAnimationFrame(tick)
    }
    tick()

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerleave', onLeave)
      geo.dispose(); material.dispose(); starGeo.dispose(); starMat.dispose()
      renderer.dispose()
    }
  }, [])

  return <canvas ref={canvasRef} className="webgl" aria-hidden="true" />
}
