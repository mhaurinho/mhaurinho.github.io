import * as THREE from 'three'

// Cada forma recebe (índice, total) e devolve [x, y, z].
// A ordem das formas acompanha a ordem das seções da página (data-shape).
const TAU = Math.PI * 2
const r = Math.random
const jit = (s) => (r() - 0.5) * s
const hash = (n) => {
  const x = Math.sin(n * 12.9898) * 43758.5453
  return x - Math.floor(x)
}
const rotX = ([x, y, z], a) => [x, y * Math.cos(a) - z * Math.sin(a), y * Math.sin(a) + z * Math.cos(a)]
const rotZ = ([x, y, z], a) => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a), z]

// 00 — Hero: globo de dados
function sphere(i, n) {
  const shell = Math.floor(n * 0.82)
  if (i < shell) {
    const y = 1 - (2 * (i + 0.5)) / shell
    const rad = Math.sqrt(1 - y * y)
    const th = i * 2.399963
    const R = 2.3 + jit(0.05)
    return [Math.cos(th) * rad * R, y * R, Math.sin(th) * rad * R]
  }
  const R = 1.5 * Math.cbrt(r())
  const th = r() * TAU
  const ph = Math.acos(2 * r() - 1)
  return [R * Math.sin(ph) * Math.cos(th), R * Math.cos(ph), R * Math.sin(ph) * Math.sin(th)]
}

// 01 — Perfil: hélice de DNA
function helix(i) {
  const t = r()
  const y = (t - 0.5) * 6.4
  const ang = t * TAU * 2.6
  let p
  if (i % 11 === 0) {
    const s = r() * 2 - 1
    p = [Math.cos(ang) * 1.3 * s, y, Math.sin(ang) * 1.3 * s]
  } else {
    const a = ang + (i % 2) * Math.PI
    p = [Math.cos(a) * 1.3 + jit(0.08), y + jit(0.05), Math.sin(a) * 1.3 + jit(0.08)]
  }
  return rotZ(p, 0.9)
}

// 02 — Experiência: linha do tempo com anéis (um por empresa)
function timeline(i) {
  const K = 5
  const from = [-3.8, -1.3, -1.2]
  const to = [3.8, 1.3, 0.4]
  const lerp = (t) => from.map((v, j) => v + (to[j] - v) * t)
  if (i % 4 === 0) {
    const c = lerp(r())
    return [c[0] + jit(0.04), c[1] + jit(0.04), c[2] + jit(0.04)]
  }
  const k = i % K
  const c = lerp(k / (K - 1))
  const a = r() * TAU
  const rad = 0.42 + k * 0.1 + jit(0.04)
  if (i % 9 === 0) return [c[0] + jit(0.12), c[1] + jit(0.12), c[2] + jit(0.12)]
  return [c[0] + jit(0.03), c[1] + Math.cos(a) * rad, c[2] + Math.sin(a) * rad]
}

// 03 — Stack: nó toroidal
function knot() {
  const t = r() * TAU
  const rr = Math.cos(3 * t) + 2
  const base = [rr * Math.cos(2 * t) * 0.78, rr * Math.sin(2 * t) * 0.78, -Math.sin(3 * t) * 0.78]
  const th = r() * TAU
  const ph = Math.acos(2 * r() - 1)
  const s = 0.2 * Math.sqrt(r())
  return [
    base[0] + s * Math.sin(ph) * Math.cos(th),
    base[1] + s * Math.cos(ph),
    base[2] + s * Math.sin(ph) * Math.sin(th),
  ]
}

// 04 — Projetos: superfície de onda (dados em movimento)
function wave(i, n) {
  const cols = Math.ceil(Math.sqrt(n * 1.8))
  const rows = Math.ceil(n / cols)
  const x = ((i % cols) / cols - 0.5) * 9.5
  const z = (Math.floor(i / cols) / rows - 0.5) * 5
  const y = Math.sin(x * 1.1) * Math.cos(z * 1.3) * 0.65
  return rotX([x, y - 0.2, z], 0.65)
}

// 05 — GitHub: gráfico de contribuições em 3D
function contrib() {
  const C = 40
  const R = 7
  const cell = Math.floor(r() * C * R)
  const c = cell % C
  const row = Math.floor(cell / C)
  const h = hash(cell + 7)
  const height = h < 0.3 ? 0.04 : h * h * 1.6
  const s = 0.21
  const p = [(c - (C - 1) / 2) * s + jit(0.14), ((R - 1) / 2 - row) * s + jit(0.14), r() * height]
  return rotX(p, -0.95)
}

// 06 — Formação: icosaedro (estrutura do conhecimento)
const icoEdges = (() => {
  const g = new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(2.3, 1))
  return g.attributes.position.array
})()
function ico(i) {
  const E = icoEdges.length / 6
  const e = i % E
  const a = icoEdges.subarray(e * 6, e * 6 + 3)
  const b = icoEdges.subarray(e * 6 + 3, e * 6 + 6)
  const t = i % 7 === 0 ? (r() < 0.5 ? 0 : 1) : r()
  const sp = i % 7 === 0 ? 0.1 : 0.03
  return [a[0] + (b[0] - a[0]) * t + jit(sp), a[1] + (b[1] - a[1]) * t + jit(sp), a[2] + (b[2] - a[2]) * t + jit(sp)]
}

// 07 — Contato: galáxia
function galaxy(i) {
  const rad = Math.pow(r(), 0.75) * 3.8
  const branch = ((i % 3) / 3) * TAU
  const spin = rad * 1.15
  const sc = Math.pow(r(), 3) * (r() < 0.5 ? 1 : -1) * 0.5 * (1 + rad * 0.2)
  const p = [
    Math.cos(branch + spin) * rad + sc,
    Math.pow(r(), 3) * (r() < 0.5 ? 1 : -1) * 0.3,
    Math.sin(branch + spin) * rad + jit(0.4) * Math.pow(r(), 2),
  ]
  return rotX(p, 1.05)
}

export const SHAPES = [sphere, helix, timeline, knot, wave, contrib, ico, galaxy]

export function buildShapes(n) {
  return SHAPES.map((fn) => {
    const arr = new Float32Array(n * 3)
    for (let i = 0; i < n; i++) {
      const [x, y, z] = fn(i, n)
      arr[i * 3] = x
      arr[i * 3 + 1] = y
      arr[i * 3 + 2] = z
    }
    return arr
  })
}
