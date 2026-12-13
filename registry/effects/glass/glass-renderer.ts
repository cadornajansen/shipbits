import { createDisplacementMap, type GlassSettings } from "./glass-optics"

type GlassGeometry = {
  sceneWidth: number
  sceneHeight: number
  left: number
  top: number
  width: number
  height: number
  prismatic?: boolean
}

export type GlassRenderer = {
  setBackdrop(source: HTMLCanvasElement): void
  draw(settings: GlassSettings, geometry: GlassGeometry): void
  dispose(): void
}

const vertexSource = `#version 300 es
  const vec2 corners[3] = vec2[3](vec2(-1, -1), vec2(3, -1), vec2(-1, 3));
  out vec2 paneUV;

  void main() {
    vec2 corner = corners[gl_VertexID];
    gl_Position = vec4(corner, 0, 1);
    // Both input textures and the Studio scene use a top-left origin.
    paneUV = vec2(0.5) + corner * vec2(0.5, -0.5);
  }
`

const fragmentSource = `#version 300 es
  precision highp float;
  uniform sampler2D backdrop;
  uniform sampler2D bevel;
  uniform vec2 sceneSize;
  uniform vec4 pane;
  uniform float bend;
  uniform float dispersion;
  uniform bool prismatic;
  in vec2 paneUV;
  out vec4 color;

  vec3 samplePrism(vec2 sceneUV, vec2 normal) {
    float slope = min(length(normal), 1.0);
    if (bend == 0.0 || slope < 0.0001) return texture(backdrop, sceneUV).rgb;

    vec2 ray = normal / slope * bend / sceneSize;
    // The shoulder enlarges detail; the narrow outer lip folds the view
    // back outwards, reflecting the actual light and dark areas beside it.
    float shoulder = slope * (1.65 - 0.52 * slope);
    float lip = smoothstep(0.88, 1.0, slope);
    vec2 center = sceneUV - ray * mix(shoulder, -0.46, lip);
    if (dispersion == 0.0) return texture(backdrop, center).rgb;

    // Nine wavelengths sample different parts of the backdrop. Overlapping
    // RGB response curves turn a narrow bright stroke into a graded spectrum.
    vec2 spread = ray * dispersion * slope;
    vec3 light = vec3(0.0);
    vec3 totalWeight = vec3(0.0);
    for (int i = 0; i < 9; ++i) {
      float wavelength = float(i) / 8.0;
      vec3 delta = (wavelength - vec3(0.12, 0.50, 0.88)) / 0.17;
      vec3 weight = exp(-0.5 * delta * delta);
      light += weight * texture(backdrop, center + (wavelength - 0.5) * spread).rgb;
      totalWeight += weight;
    }
    return light / totalWeight;
  }

  void main() {
    vec2 sceneUV = (pane.xy + paneUV * pane.zw) / sceneSize;
    // The optics map encodes an undisturbed pixel as byte 128, in both axes.
    vec2 normal = (texture(bevel, paneUV).rg * 255.0 - 128.0) / 127.0;
    if (prismatic) {
      color = vec4(samplePrism(sceneUV, normal), 1.0);
      return;
    }
    vec2 offset = normal * bend / sceneSize;
    color = vec4(
      texture(backdrop, sceneUV - offset * (1.0 + dispersion)).r,
      texture(backdrop, sceneUV - offset).g,
      texture(backdrop, sceneUV - offset * (1.0 - dispersion)).b,
      1.0
    );
  }
`

function createProgram(gl: WebGL2RenderingContext): WebGLProgram | null {
  const program = gl.createProgram()
  if (!program) return null

  function attachShader(type: number, source: string): boolean {
    const shader = gl.createShader(type)
    if (!shader) return false
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(program!, shader)
    gl.deleteShader(shader)
    return true
  }

  if (
    attachShader(gl.VERTEX_SHADER, vertexSource) &&
    attachShader(gl.FRAGMENT_SHADER, fragmentSource)
  ) {
    gl.linkProgram(program)
    if (gl.getProgramParameter(program, gl.LINK_STATUS)) return program
  }
  gl.deleteProgram(program)
  return null
}

function createTexture(
  gl: WebGL2RenderingContext,
  unit: number
): WebGLTexture | null {
  const texture = gl.createTexture()
  if (!texture) return null
  gl.activeTexture(unit)
  gl.bindTexture(gl.TEXTURE_2D, texture)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
  return texture
}

export function createGlassRenderer(
  canvas: HTMLCanvasElement
): GlassRenderer | null {
  const gl = canvas.getContext("webgl2", {
    alpha: false,
    antialias: false,
    depth: false,
    stencil: false,
  })
  if (!gl) return null
  const program = createProgram(gl)
  if (!program) return null
  const backdrop = createTexture(gl, gl.TEXTURE0)
  const bevel = createTexture(gl, gl.TEXTURE1)
  if (!backdrop || !bevel) {
    gl.deleteTexture(backdrop)
    gl.deleteTexture(bevel)
    gl.deleteProgram(program)
    return null
  }

  gl.useProgram(program)
  gl.uniform1i(gl.getUniformLocation(program, "backdrop"), 0)
  gl.uniform1i(gl.getUniformLocation(program, "bevel"), 1)
  const sceneSize = gl.getUniformLocation(program, "sceneSize")
  const pane = gl.getUniformLocation(program, "pane")
  const bend = gl.getUniformLocation(program, "bend")
  const dispersion = gl.getUniformLocation(program, "dispersion")
  const prismatic = gl.getUniformLocation(program, "prismatic")

  let bevelKey = ""
  let textureWidth = 0
  let textureHeight = 0

  return {
    setBackdrop(source) {
      gl.activeTexture(gl.TEXTURE0)
      if (source.width === textureWidth && source.height === textureHeight) {
        gl.texSubImage2D(
          gl.TEXTURE_2D,
          0,
          0,
          0,
          gl.RGBA,
          gl.UNSIGNED_BYTE,
          source
        )
      } else {
        gl.texImage2D(
          gl.TEXTURE_2D,
          0,
          gl.RGBA,
          gl.RGBA,
          gl.UNSIGNED_BYTE,
          source
        )
        textureWidth = source.width
        textureHeight = source.height
      }
    },
    draw(
      settings,
      {
        sceneWidth,
        sceneHeight,
        left,
        top,
        width,
        height,
        prismatic: usePrism = false,
      }
    ) {
      if (
        !textureWidth ||
        !textureHeight ||
        sceneWidth <= 0 ||
        sceneHeight <= 0 ||
        width <= 0 ||
        height <= 0
      )
        return
      const { radius, depth, refraction } = settings
      // Stretch the existing bevel with the thumb. Sampling the backdrop still
      // uses its transformed screen bounds so the letters line up as it moves.
      const bevelWidth = canvas.clientWidth || width
      const bevelHeight = canvas.clientHeight || height
      const key = `${bevelWidth}/${bevelHeight}/${radius}/${depth}`
      if (bevelKey !== key) {
        const map = createDisplacementMap(bevelWidth, bevelHeight, radius, depth)
        gl.activeTexture(gl.TEXTURE1)
        gl.texImage2D(
          gl.TEXTURE_2D,
          0,
          gl.RGBA,
          map.width,
          map.height,
          0,
          gl.RGBA,
          gl.UNSIGNED_BYTE,
          map.pixels
        )
        bevelKey = key
      }
      gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight)
      gl.uniform2f(sceneSize, sceneWidth, sceneHeight)
      gl.uniform4f(pane, left, top, width, height)
      gl.uniform1f(
        bend,
        (refraction / 100) * Math.min(depth, width / 2, height / 2)
      )
      gl.uniform1i(prismatic, usePrism ? 1 : 0)
      gl.uniform1f(
        dispersion,
        (settings.dispersion / 100) * (usePrism ? 1 : 0.12)
      )
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    },
    dispose() {
      gl.useProgram(null)
      gl.deleteTexture(backdrop)
      gl.deleteTexture(bevel)
      gl.deleteProgram(program)
    },
  }
}
