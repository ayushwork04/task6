import { useEffect, useRef } from 'react'
import { createSheetMesh } from '../../hooks/curlShapes.js'

const vertex = `attribute vec4 a;attribute float light;uniform vec2 shift;varying vec2 uv;varying float lit;
void main(){uv=a.zw;lit=light;gl_Position=vec4((a.xy+shift)*vec2(1.,-1.),0.,1.);}`
const fragment = `precision mediump float;uniform sampler2D image;uniform vec3 tone;varying vec2 uv;varying float lit;
void main(){vec4 c=texture2D(image,uv);gl_FragColor=vec4(c.rgb*tone*lit,c.a);}`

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

/** Outline of the visible part of an image: left, top, right, bottom, 0..1. */
function readOutline(image) {
  const size = 160
  const probe = document.createElement('canvas')
  probe.width = size
  probe.height = size
  const pen = probe.getContext('2d', { willReadFrequently: true })
  pen.drawImage(image, 0, 0, size, size)
  const { data } = pen.getImageData(0, 0, size, size)
  const box = [size, size, 0, 0]
  for (let i = 0; i < size * size; i += 1) {
    if (data[i * 4 + 3] < 40) continue
    const x = i % size
    const y = Math.floor(i / size)
    box[0] = Math.min(box[0], x)
    box[1] = Math.min(box[1], y)
    box[2] = Math.max(box[2], x + 1)
    box[3] = Math.max(box[3], y + 1)
  }
  return box.map((edge) => edge / size)
}

/**
 * Bends the image inside `sourceRef` like a warm sheet. The timeline drives
 * --open from 0 (curled up) to 1 (flat, identical to the image itself).
 * Where WebGL or the image pixels are not available the canvas is marked
 * data-flat, and the timeline swings the plain image in instead.
 */
export default function CurlingSheet({ sourceRef }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const source = sourceRef.current
    const gl = canvas.getContext('webgl', { premultipliedAlpha: true, antialias: true })
    const program = gl && createProgram(gl)
    const setFlat = (flat) => {
      if ((canvas.dataset.flat === 'true') === flat) return
      canvas.dataset.flat = String(flat)
      canvas.dispatchEvent(new CustomEvent('split:change', { bubbles: true }))
    }
    if (!program) {
      setFlat(true)
      return undefined
    }
    gl.useProgram(program)
    gl.enable(gl.BLEND)
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true)
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer())
    for (const [name, size, offset] of [
      ['a', 4, 0],
      ['light', 1, 16],
    ]) {
      const place = gl.getAttribLocation(program, name)
      gl.enableVertexAttribArray(place)
      gl.vertexAttribPointer(place, size, gl.FLOAT, false, 20, offset)
    }
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture())
    for (const [key, value] of [
      [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE],
      [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE],
      [gl.TEXTURE_MIN_FILTER, gl.LINEAR],
      [gl.TEXTURE_MAG_FILTER, gl.LINEAR],
    ]) {
      gl.texParameteri(gl.TEXTURE_2D, key, value)
    }
    const at = (name) => gl.getUniformLocation(program, name)

    let mesh = null
    let painted = ''
    const load = () => {
      const image = source.querySelector('img')
      if (!image?.complete || !image.naturalWidth) return
      try {
        mesh = createSheetMesh(readOutline(image), image.naturalHeight / image.naturalWidth)
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image)
        gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, mesh.indices, gl.STATIC_DRAW)
        painted = ''
        setFlat(false)
      } catch {
        // An image from another site may not be read back.
        mesh = null
        setFlat(true)
      }
    }
    load()
    source.addEventListener('load', load, true)

    let frame = 0
    const draw = () => {
      frame = requestAnimationFrame(draw)
      const open = parseFloat(canvas.style.getPropertyValue('--open')) || 0
      if (!mesh || open <= 0 || open >= 1) return
      const size = Math.min(2200, Math.round(canvas.clientWidth * Math.min(window.devicePixelRatio, 2)))
      if (painted === `${open}/${size}`) return
      painted = `${open}/${size}`
      if (canvas.width !== size) {
        canvas.width = size
        canvas.height = size
        gl.viewport(0, 0, size, size)
      }
      const { vertices, curl } = mesh.shape(open)
      gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.DYNAMIC_DRAW)
      gl.clear(gl.COLOR_BUFFER_BIT)
      // The thick baked edge first, then the face over it.
      for (const [depth, ...tone] of [
        [0.016 * curl, 0.5, 0.34, 0.24],
        [0.009 * curl, 0.62, 0.45, 0.32],
        [0, 1, 1, 1],
      ]) {
        if (depth === 0 && tone[0] < 1) continue
        gl.uniform2f(at('shift'), -0.7 * depth, depth)
        gl.uniform3fv(at('tone'), tone)
        gl.drawElements(gl.TRIANGLES, mesh.indices.length, gl.UNSIGNED_SHORT, 0)
      }
    }
    // Only spend GPU time while the sheet can be seen.
    const watcher = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame)
      if (entry.isIntersecting) frame = requestAnimationFrame(draw)
    })
    watcher.observe(canvas)
    return () => {
      watcher.disconnect()
      cancelAnimationFrame(frame)
      source.removeEventListener('load', load, true)
    }
  }, [sourceRef])

  return (
    <canvas
      ref={canvasRef}
      data-curl=""
      aria-hidden="true"
      className="absolute top-0 left-0 aspect-square w-[200%] max-w-none -translate-1/2"
    />
  )
}
