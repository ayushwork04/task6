import { useEffect, useRef } from 'react'

const vertex = `attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`
const fragment = `precision highp float;
uniform vec2 size; uniform float time, level, ripple, centre;
uniform vec3 deep, mid, shine, glow;
float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
float off(float x){float d=x-centre*size.x/size.y;return sqrt(d*d+.006);}
float swell(float x){return .010*sin(x*3.1+time*.9)+.006*sin(x*7.3-time*1.3)+.004*sin(x*13.+time*1.9)
  +.022*ripple*exp(-off(x)*3.)*sin(off(x)*16.-time*7.);}
float relief(vec2 p){vec2 w=vec2(noise(p*.7+time*.12),noise(p*.7+9.-time*.1));
  return noise(p*vec2(1.1,1.5)+w*2.4+vec2(time*.10,0.))*.7+noise(p*vec2(2.7,3.3)+w*3.2-vec2(0.,time*.16))*.3;}
void main(){
  vec2 uv=gl_FragCoord.xy/size;float aspect=size.x/size.y;float x=uv.x*aspect;
  float depth=level+swell(x)-uv.y;
  float cover=smoothstep(0.,1.6/size.y,depth);
  if(cover<=0.){gl_FragColor=vec4(0.);return;}
  float z=1./(depth*1.5+.24);
  vec2 p=vec2((x-aspect*.5)*z*1.5,z*2.1);
  float h=relief(p),e=.05;
  vec2 g=vec2(relief(p+vec2(e,0.))-h,relief(p+vec2(0.,e))-h)/e;
  float ring=length(vec2(x-centre*aspect,(depth-.11)*2.7));
  // Broad rings with a bright crest, rolling away from the splash.
  float roll=sin(ring*13.-time*3.6+noise(p*1.4)*.9);
  float rings=(roll*.5+smoothstep(.86,1.,roll)*1.3)*exp(-ring*.7)*ripple;
  float light=.56+g.y*.24-g.x*.2+rings*.3;
  vec3 c=mix(deep,mid,smoothstep(.0,.62,light));
  float glint=smoothstep(.82,1.08,light+h*.3);
  c=mix(c,shine,glint*.9);
  c=mix(c,mid*1.12,smoothstep(.03,0.,depth)*.7);
  c=mix(c,shine,smoothstep(.007,.001,depth)*.55);
  // Light from the finale warms the whole pool.
  c=mix(c,glow*(.35+light*.8),ripple*.32);
  c*=mix(1.,.8,smoothstep(.1,.6,depth));
  gl_FragColor=vec4(c*cover,cover);
}`

function createProgram(gl) {
  const program = gl.createProgram()
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ]) {
    const shader = gl.createShader(type)
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
  }
  gl.linkProgram(program)
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null
}

/** Resolves any CSS colour to 0..1 RGB so the shader follows the palette. */
function readColour(scratch, value) {
  scratch.clearRect(0, 0, 1, 1)
  scratch.fillStyle = value
  scratch.fillRect(0, 0, 1, 1)
  return [...scratch.getImageData(0, 0, 1, 1).data.slice(0, 3)].map((n) => n / 255)
}

/**
 * Live pool of glaze. It is pure decoration drawn from three palette colours;
 * no content image lives in here. The timeline sets three custom properties:
 * --level (0..1 of the height), --ripple (0..1) and --centre (0..1 across).
 */
export default function LiquidSurface({ className }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const gl = canvas.getContext('webgl', { premultipliedAlpha: true, antialias: false })
    const program = gl && createProgram(gl)
    if (!program) {
      canvas.dataset.flat = 'true'
      return undefined
    }
    gl.useProgram(program)
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    gl.enableVertexAttribArray(0)
    gl.vertexAttribPointer(gl.getAttribLocation(program, 'a'), 2, gl.FLOAT, false, 0, 0)
    const at = (name) => gl.getUniformLocation(program, name)
    const scratch = document.createElement('canvas').getContext('2d', { willReadFrequently: true })
    const still = window.matchMedia('(prefers-reduced-motion: reduce)')

    let frame = 0
    let blank = false
    let painted = ''
    const draw = (now) => {
      frame = requestAnimationFrame(draw)
      const level = parseFloat(canvas.style.getPropertyValue('--level')) || 0
      if (level <= 0) {
        if (!blank) gl.clear(gl.COLOR_BUFFER_BIT)
        blank = true
        return
      }
      const width = Math.round(canvas.clientWidth * 0.75)
      const height = Math.round(canvas.clientHeight * 0.75)
      if (still.matches && !blank && painted === `${level}/${width}/${height}`) return
      painted = `${level}/${width}/${height}`
      blank = false
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width
        canvas.height = height
        gl.viewport(0, 0, width, height)
      }
      const style = getComputedStyle(canvas)
      const palette = {
        deep: '--color-glaze-deep',
        mid: '--color-glaze',
        shine: '--color-glaze-shine',
        glow: '--color-accent',
      }
      for (const [name, token] of Object.entries(palette)) {
        gl.uniform3fv(at(name), readColour(scratch, style.getPropertyValue(token)))
      }
      gl.uniform2f(at('size'), width, height)
      gl.uniform1f(at('time'), still.matches ? 0 : now / 1000)
      gl.uniform1f(at('level'), level)
      gl.uniform1f(at('ripple'), parseFloat(canvas.style.getPropertyValue('--ripple')) || 0)
      gl.uniform1f(at('centre'), parseFloat(canvas.style.getPropertyValue('--centre')) || 0.5)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    }

    // Only spend GPU time while the pool can be seen.
    const watcher = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame)
      if (entry.isIntersecting) frame = requestAnimationFrame(draw)
    })
    watcher.observe(canvas)
    return () => {
      watcher.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [])

  return <canvas ref={canvasRef} data-liquid="" aria-hidden="true" className={`liquid ${className}`} />
}
