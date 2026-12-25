import {readFileSync} from 'node:fs'
import {stripTypeScriptTypes} from 'node:module'

// Run from the repository root with Node 24, using a trusted checkout. The
// checked-in standalone HTML is the browser layout/interaction template. Only
// regenerate the geometry class from the native Lens Studio project, keeping
// the local preview and the published gallery's navigation identical.
const template = readFileSync(new URL('./try-it.html', import.meta.url), 'utf8')
const model = readFileSync(new URL('../Assets/Scripts/PocketGardenModels.ts', import.meta.url), 'utf8')
const source = model.replace(/^import .+$/gm, '').replace(/@component|@input/g, '')
const sourceLines = source.split('\n')
const transpiled = stripTypeScriptTypes(source).split('\n').map((line,i) =>
  line.trim() ? sourceLines[i].match(/^\s*/)[0] + line.trim().replace(/ {2,}/g, ' ').replace(/ +([,)])/g, '$1') : ''
).join('\n').trim()
const start = '// BEGIN GARDEN MODEL'
const end = '// END GARDEN MODEL'
const from = template.indexOf(start)
const to = template.indexOf(end)
if (from === -1 || to === -1 || to <= from) throw new Error('Missing garden model markers')
process.stdout.write(template.slice(0, from+start.length) + '\n' + transpiled + '\n' + template.slice(to))
