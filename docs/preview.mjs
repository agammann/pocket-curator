import {readFileSync} from 'node:fs'
import {stripTypeScriptTypes} from 'node:module'

// Run from the repository root with Node 24. Only use a trusted checkout.
function component(name) {
  const source = readFileSync('Assets/Scripts/' + name + '.ts', 'utf8')
  return stripTypeScriptTypes(source.replace(/^import .+$/gm, '').replace(/@component|@input/g, ''))
}

console.log(`<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Pocket Curator · Browser preview</title>
<style>
  body {margin:0;background:#112c30;color:#fff9e9;font:20px/1.4 system-ui;text-align:center}
  main {max-width:1080px;margin:auto;padding:28px 16px}
  header {display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px}
  h1 {margin:0;font:700 36px Georgia,serif}
  @media(max-width:420px){main{padding:16px 8px}header{justify-content:center}h1{font-size:28px}}
  header span {color:#a7e6d6;font-weight:600}
  canvas {display:block;width:100%;height:auto;margin:12px 0}
  button {border:2px solid #95ccbd;border-radius:30px;background:transparent;color:inherit;
          min-height:48px;min-width:0;overflow-wrap:anywhere;font:600 clamp(14px,3.5vw,23px) system-ui;padding:10px 2px;cursor:pointer}
  button:focus-visible {outline:3px solid white;outline-offset:4px}
  button[aria-pressed=true] {background:#a7e6d6;color:#112c30}
  .choices {display:grid;grid-template-columns:repeat(3,1fr);gap:6px}
  .choices button {width:100%;max-width:220px;justify-self:center}
  h2 {color:#a7e6d6;letter-spacing:.12em;font-size:20px;margin:28px 0 6px}
  p {margin:0;font:clamp(20px,3.3vw,32px)/1.35 Georgia,serif}
  #motion {margin-top:24px;font-size:16px;padding-inline:20px}
.viewpoints {display:flex;justify-content:center;gap:8px;flex-wrap:wrap;margin:18px auto}
.viewpoints button {font-size:15px;padding:8px 14px;min-height:44px}
</style>
<main>
  <header><h1>Pocket Curator</h1><span>Browser preview</span></header>
  <canvas width="2160" height="816" role="img" aria-label="A flower, a bee and a mushroom on a miniature shelf"></canvas>
  <div class="viewpoints" role="group" aria-label="Museum viewpoint"><button data-view="left">Look left</button><button data-view="front" aria-pressed="true">Front</button><button data-view="right">Look right</button><button data-view="above">Look above</button></div>
  <div class="choices"><button>Flower</button><button>Bee</button><button>Mushroom</button></div>
  <div role="status" aria-atomic="true"><h2></h2><p></p></div>
  <button id="motion"></button>
</main>
<script type="module">
// Supply just the scene operations that the garden uses, in centimetres.
class vec3 {
  constructor(x, y, z) { Object.assign(this, {x, y, z}) }
  static forward() { return new vec3(0, 0, 1) }
}
const quat = {angleAxis: (angle, axis) => angle * axis.z}
const MeshTopology = {Triangles: 0}, MeshIndexType = {UInt16: 0}
class MeshBuilder {
  appendVerticesInterleaved(values) { this.vertices = values }
  appendIndices(values) { this.indices = values }
  getMesh() { return this }
  updateMesh() {}
}
class Node3D {
  angle = 0
  position = new vec3(0, 0, 0)
  scale = new vec3(1, 1, 1)
  children = []
  setParent(parent) { parent.children.push(this) }
  getTransform() { return this }
  setLocalPosition(v) { this.position = v }
  setLocalRotation(angle) { this.angle = angle }
  setLocalScale(v) { this.scale = v }
  createComponent() { return this }
}
const global = {scene: {createSceneObject: () => new Node3D()}}
class BaseScriptComponent {
  sceneObject = new Node3D()
  createEvent(name) { return {bind: fn => { this[name] = fn }} }
}
const requireAsset = () => null
const print = console.log
let delta = 0
const getDeltaTime = () => delta

${component('PocketGardenModels')}
${component('PocketCuratorPanelUI')}
${component('PocketCuratorMain')}
// Orthographic projection with selectable viewpoints. Interpolate the project's
// vertex colours across its indexed triangles with a software depth buffer.
const canvas = document.querySelector('canvas')
const {width, height} = canvas
const ctx = canvas.getContext('2d')
const frame = ctx.createImageData(width, height)
const depth = new Float32Array(width * height)

function triangle(a, b, c) {
  const dx = b[0]-a[0], dy = b[1]-a[1], ex = c[0]-a[0], ey = c[1]-a[1]
  const area = dx*ey - dy*ex
  if (Math.abs(area) < 0.0001) return
  const left = Math.max(0, Math.ceil(Math.min(a[0], b[0], c[0])))
  const right = Math.min(width-1, Math.max(a[0], b[0], c[0]))
  const top = Math.max(0, Math.ceil(Math.min(a[1], b[1], c[1])))
  const bottom = Math.min(height-1, Math.max(a[1], b[1], c[1]))
  for (let y=top; y<=bottom; y++) {
    for (let x=left; x<=right; x++) {
      const v = ((x-a[0])*ey - (y-a[1])*ex)/area
      const w = ((y-a[1])*dx - (x-a[0])*dy)/area
      const u = 1-v-w
      if (Math.min(u,v,w) < -1e-8) continue
      const z = u*a[2]+v*b[2]+w*c[2], pixel = y*width+x
      if (z <= depth[pixel]) continue
      depth[pixel] = z
      for (let k=0; k<4; k++) {
        frame.data[pixel*4+k] = 255*(u*a[3+k]+v*b[3+k]+w*c[3+k])
      }
    }
  }
}

function draw(node, parent) {
  const cosine = Math.cos(node.angle), sine = Math.sin(node.angle)
  function project(x, y, z) {
    x *= node.scale.x
    y *= node.scale.y
    return parent(node.position.x+x*cosine-y*sine, node.position.y+x*sine+y*cosine,
                  node.position.z+z*node.scale.z)
  }
  if (node.mesh) {
    const {vertices, indices} = node.mesh
    const points = []
    for (let i=0; i<vertices.length; i+=7) {
      const p = project(vertices[i], vertices[i+1], vertices[i+2])
      points.push([...p, ...vertices.slice(i+3,i+7)])
    }
    for (let i=0; i<indices.length; i+=3) {
      triangle(points[indices[i]], points[indices[i+1]], points[indices[i+2]])
    }
  }
  for (const child of node.children) draw(child, project)
}

// Use HTML controls and text in place of the Lens UI and omit the audio lifecycle.
const controller = new PocketCuratorMain()
const garden = controller.garden = new PocketGardenModels()
garden.onAwake()
controller.panel = Object.create(PocketCuratorPanelUI.prototype)
controller.panel.titleText = {set text(s) {document.querySelector('h2').textContent = s}}
controller.panel.factText = {set text(s) {document.querySelector('p').textContent = s}}
const buttons = [...document.querySelectorAll('.choices button')]
function select(index) {
  controller.select(index)
  buttons.forEach((button,i) => button.setAttribute('aria-pressed', i === index))
  render(0)
}
const viewpoints = {left:[-.52,.2], front:[0,.2], right:[.52,.2], above:[0,.65]}
let camera = viewpoints.front
const viewButtons = [...document.querySelectorAll("[data-view]")]
function setView(name) {
  camera = viewpoints[name]
  viewButtons.forEach(button => button.setAttribute("aria-pressed", button.dataset.view === name))
  render(0)
}
viewButtons.forEach(button => button.onclick = () => setView(button.dataset.view))
function render(dt) {
  delta = dt
  garden.UpdateEvent()
  depth.fill(-Infinity)
  frame.data.fill(0)
  const [yaw,pitch] = camera, cy=Math.cos(yaw), sy=Math.sin(yaw), cp=Math.cos(pitch), sp=Math.sin(pitch)
  draw(garden.sceneObject, (x,y,z) => {
    const side = x*cy+z*sy, forward = -x*sy+z*cy
    return [width/2+34*side, 609-34*(y*cp-forward*sp), y*sp+forward*cp]
  })
  ctx.putImageData(frame,0,0)
}
buttons.forEach((button,i) => button.onclick = () => select(i))
select(-1)
const motion = document.querySelector('#motion')
let paused = matchMedia('(prefers-reduced-motion: reduce)').matches
function label() { motion.textContent = paused ? 'Play motion' : 'Pause motion' }
motion.onclick = () => { paused = !paused; label() }
label()
let last = performance.now()
function animate(now) {
  if (!paused && garden.selected >= 0) render(Math.max(0,now-last)/1000)
  last = now
  requestAnimationFrame(animate)
}
requestAnimationFrame(animate)
</script>
</html>`)
