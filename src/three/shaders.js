// Partículas que "morfam" entre 8 formas conforme o scroll (uMorph de 0 a 7).
export const vertexShader = /* glsl */ `
  attribute vec3 s1;
  attribute vec3 s2;
  attribute vec3 s3;
  attribute vec3 s4;
  attribute vec3 s5;
  attribute vec3 s6;
  attribute vec3 s7;
  attribute float aRnd;

  uniform float uTime;
  uniform float uMorph;
  uniform float uScatter;
  uniform float uSize;
  uniform float uPixel;
  uniform vec3  uMouse;
  uniform vec3  uColorA;
  uniform vec3  uColorB;
  uniform vec3  uColorC;

  varying vec3  vColor;
  varying float vAlpha;

  float stage(float k) {
    // cada partícula sai com um pequeno atraso próprio -> transição orgânica
    return smoothstep(0.0, 1.0, clamp((uMorph - k) * 1.6 - aRnd * 0.6, 0.0, 1.0));
  }

  void main() {
    vec3 p = position;
    p = mix(p, s1, stage(0.0));
    p = mix(p, s2, stage(1.0));
    p = mix(p, s3, stage(2.0));
    p = mix(p, s4, stage(3.0));
    p = mix(p, s5, stage(4.0));
    p = mix(p, s6, stage(5.0));
    p = mix(p, s7, stage(6.0));

    // respiração + explosão com a velocidade do scroll
    p += 0.04 * sin(uTime * (0.6 + aRnd) + p.yzx * 2.5);
    p *= 1.0 + uScatter * (0.25 + aRnd * 0.6);

    vec4 wp = modelMatrix * vec4(p, 1.0);

    // repulsão pelo mouse
    vec2 dir = wp.xy - uMouse.xy;
    float d = length(dir);
    float push = 1.0 - smoothstep(0.0, 1.4, d);
    wp.xy += normalize(dir + 0.0001) * push * 0.7;
    wp.z  += push * 0.6;

    vec4 mv = viewMatrix * wp;
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * uPixel * (0.45 + aRnd * 0.9) / -mv.z;

    float t = fract(aRnd + p.y * 0.08 + uTime * 0.03);
    vec3 col = mix(uColorA, uColorB, smoothstep(0.2, 0.8, t));
    col = mix(col, uColorC, step(0.965, aRnd));
    vColor = col + push * 0.6;
    vAlpha = 0.55 + 0.45 * sin(uTime * 1.5 + aRnd * 40.0);
  }
`

export const fragmentShader = /* glsl */ `
  varying vec3  vColor;
  varying float vAlpha;

  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float a = pow(1.0 - d * 2.0, 1.7);
    gl_FragColor = vec4(vColor, a * vAlpha);
  }
`
