import { useEffect, useRef } from 'react'

const vertexSource = `
attribute vec2 a_position;
void main() {
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`

const fragmentSource = `
precision mediump float;
uniform vec2 u_resolution;
uniform float u_time;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}

float fbm(vec2 p) {
  float value = 0.0;
  float amplitude = 0.5;
  for (int i = 0; i < 4; i++) {
    value += amplitude * noise(p);
    p *= 2.03;
    amplitude *= 0.5;
  }
  return value;
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_resolution;
  vec2 p = (uv - 0.5) * vec2(u_resolution.x / u_resolution.y, 1.0);
  float t = u_time * 0.12;
  float drift = fbm(p * 1.7 + vec2(t * 0.25, -t * 0.17));
  vec2 warped = p + vec2(drift - 0.5, fbm(p * 2.1 - t * 0.15) - 0.5) * 0.21;
  float texture = fbm(warped * 3.0 + vec2(t * 0.2, -t * 0.3));

  float charcoal = exp(-dot((warped - vec2(-0.12, 0.19)) * vec2(0.78, 1.7),
                             (warped - vec2(-0.12, 0.19)) * vec2(0.78, 1.7)) * 2.0);
  charcoal *= smoothstep(0.28, 0.75, texture) * 0.46;

  float emberBand = exp(-pow((warped.y + 0.13 + 0.055 * sin(warped.x * 2.6 + t)) * 3.0, 2.0));
  float ember = emberBand * smoothstep(0.30, 0.77, texture) *
                exp(-pow((warped.x - 0.29) * 0.9, 2.0));
  float core = exp(-dot((warped - vec2(0.45, -0.32)) * vec2(1.15, 2.4),
                         (warped - vec2(0.45, -0.32)) * vec2(1.15, 2.4)) * 2.0);

  vec3 color = vec3(0.29) * charcoal;
  color += vec3(0.55) * ember * 0.68;
  color += vec3(0.9) * core * 0.19;
  gl_FragColor = vec4(color, 1.0);
}
`

function makeShader(gl, type, source) {
  const shader = gl.createShader(type)
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader)
    return null
  }
  return shader
}

export default function HeroShader() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const gl = canvas?.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'low-power' })
    if (!gl) return

    const vertex = makeShader(gl, gl.VERTEX_SHADER, vertexSource)
    const fragment = makeShader(gl, gl.FRAGMENT_SHADER, fragmentSource)
    if (!vertex || !fragment) return

    const program = gl.createProgram()
    gl.attachShader(program, vertex)
    gl.attachShader(program, fragment)
    gl.linkProgram(program)
    gl.deleteShader(vertex)
    gl.deleteShader(fragment)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program)
      return
    }

    const buffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW)
    gl.useProgram(program)
    const position = gl.getAttribLocation(program, 'a_position')
    gl.enableVertexAttribArray(position)
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0)
    const resolution = gl.getUniformLocation(program, 'u_resolution')
    const time = gl.getUniformLocation(program, 'u_time')
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    let visible = true
    let lastFrame = 0

    const resize = () => {
      const scale = Math.min(window.devicePixelRatio || 1, 1.25, 1200 / canvas.clientWidth)
      canvas.width = Math.max(1, Math.round(canvas.clientWidth * scale))
      canvas.height = Math.max(1, Math.round(canvas.clientHeight * scale))
      gl.viewport(0, 0, canvas.width, canvas.height)
      render(0)
    }

    const render = (elapsed) => {
      gl.uniform2f(resolution, canvas.width, canvas.height)
      gl.uniform1f(time, elapsed)
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
    }

    const tick = (now) => {
      if (!visible || document.hidden || motionQuery.matches) return
      if (now - lastFrame >= 40) {
        render(now * 0.001)
        lastFrame = now
      }
      frame = requestAnimationFrame(tick)
    }

    const start = () => {
      cancelAnimationFrame(frame)
      if (motionQuery.matches) render(0)
      else if (visible && !document.hidden) frame = requestAnimationFrame(tick)
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      start()
    })
    const resizeObserver = new ResizeObserver(resize)
    observer.observe(canvas)
    resizeObserver.observe(canvas)
    motionQuery.addEventListener('change', start)
    document.addEventListener('visibilitychange', start)
    resize()
    start()

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      resizeObserver.disconnect()
      motionQuery.removeEventListener('change', start)
      document.removeEventListener('visibilitychange', start)
      gl.deleteBuffer(buffer)
      gl.deleteProgram(program)
    }
  }, [])

  return <canvas className="hero-shader" ref={canvasRef} aria-hidden="true" />
}
