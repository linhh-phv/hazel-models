#!/usr/bin/env node
// Renders NOTICE.md from models.json (the source of truth) and checks the registry.
//   node tools/notice.mjs          # rewrite NOTICE.md
//   node tools/notice.mjs --check  # fail if NOTICE.md is stale or the registry is invalid
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const registry = JSON.parse(readFileSync(join(ROOT, 'models.json'), 'utf8'))

const errors = []
const seen = new Set()
for (const m of registry.models) {
  const where = m.file ?? m.id
  if (seen.has(m.file)) errors.push(`${where}: duplicate file`)
  seen.add(m.file)
  if (m.file !== `${m.id}-${m.version}.aar`) errors.push(`${where}: file must be <id>-<version>.aar`)
  if (!/^[0-9a-f]{64}$/.test(m.sha256)) errors.push(`${where}: sha256 must be 64 lowercase hex chars`)
  if (!Number.isInteger(m.bytes) || m.bytes <= 0) errors.push(`${where}: bytes must be a positive integer`)
  if (!['yes', 'no', 'gray'].includes(m.commercial)) errors.push(`${where}: commercial must be yes | no | gray`)
  if (m.commercial !== 'yes' && m.freeFeatureOnly !== true) errors.push(`${where}: commercial ${m.commercial} needs freeFeatureOnly`)
  for (const license of [m.codeLicense, m.weightsLicense])
    if (/GPL|research/i.test(license)) errors.push(`${where}: ${license} is not accepted for code / weights`)
  for (const file of m.licenseFiles ?? []) if (!existsSync(join(ROOT, file))) errors.push(`${where}: missing ${file}`)
  if (!m.licenseFiles?.includes(`licenses/${m.id}.txt`)) errors.push(`${where}: licenseFiles must include licenses/${m.id}.txt`)
}

// Non-model assets (CC0 background scenes): plain JPEG files, checked by size + SHA-256 in the app.
const assets = registry.assets ?? []
for (const a of assets) {
  const where = a.file ?? a.id
  if (seen.has(a.file)) errors.push(`${where}: duplicate file`)
  seen.add(a.file)
  if (a.file !== `scene-${a.id}-${a.version}.jpg`) errors.push(`${where}: file must be scene-<id>-<version>.jpg`)
  if (!/^[0-9a-f]{64}$/.test(a.sha256)) errors.push(`${where}: sha256 must be 64 lowercase hex chars`)
  if (!Number.isInteger(a.bytes) || a.bytes <= 0) errors.push(`${where}: bytes must be a positive integer`)
  if (a.license !== 'CC0-1.0') errors.push(`${where}: scenes must be CC0-1.0 (got ${a.license})`)
  if (!a.sources?.length) errors.push(`${where}: sources required`)
  for (const src of a.sources ?? [])
    if (!['CC0-1.0', 'procedural'].includes(src.license)) errors.push(`${where}: source ${src.id} license ${src.license}`)
  for (const file of a.licenseFiles ?? []) if (!existsSync(join(ROOT, file))) errors.push(`${where}: missing ${file}`)
  if (!a.licenseFiles?.includes('licenses/scenes.txt')) errors.push(`${where}: licenseFiles must include licenses/scenes.txt`)
}

// Music tracks (CC0): plain AAC .m4a files, checked by size + SHA-256 in the app.
const music = registry.music ?? []
for (const t of music) {
  const where = t.file ?? t.id
  if (seen.has(t.file)) errors.push(`${where}: duplicate file`)
  seen.add(t.file)
  if (t.file !== `music-${t.id}-${t.version}.m4a`) errors.push(`${where}: file must be music-<id>-<version>.m4a`)
  if (!/^[0-9a-f]{64}$/.test(t.sha256)) errors.push(`${where}: sha256 must be 64 lowercase hex chars`)
  if (!Number.isInteger(t.bytes) || t.bytes <= 0) errors.push(`${where}: bytes must be a positive integer`)
  if (t.license !== 'CC0-1.0') errors.push(`${where}: music must be CC0-1.0 (got ${t.license})`)
  for (const key of ['title', 'artist', 'licenseEvidence', 'sourceUrl', 'sourceArchiveUrl'])
    if (!t[key]) errors.push(`${where}: ${key} required`)
  for (const file of t.licenseFiles ?? []) if (!existsSync(join(ROOT, file))) errors.push(`${where}: missing ${file}`)
  if (!t.licenseFiles?.includes('licenses/music.txt')) errors.push(`${where}: licenseFiles must include licenses/music.txt`)
}

const row = (key, value) => `| ${key} | ${value} |`
function section(m) {
  const s = m.source
  const ref = (s.commit ? `, commit \`${s.commit}\`` : '') + (s.release ? `, release \`${s.release}\`` : '')
  const data = m.trainingData.map((d) => `${d.name} — \`${d.license}\` (<${d.url}>)`).join('; ')
  return [
    `## ${m.name} — \`${m.file}\``,
    '',
    '| | |',
    '| --- | --- |',
    row('id / version', `\`${m.id}\` / ${m.version}`),
    row('File', `\`${m.file}\` — ${m.bytes} bytes`),
    row('SHA-256', `\`${m.sha256}\``),
    row('Used for', m.feature),
    row('Source', `<${s.repo}>${ref}`),
    row('Weights', s.weights),
    row('Paper', s.paper),
    row('Code license', `\`${m.codeLicense}\``),
    row('Weights license', `\`${m.weightsLicense}\``),
    row('Training data', data),
    row('Commercial?', `**${m.commercial}** — ${m.commercialNote}`),
    row('Free feature only', m.freeFeatureOnly ? 'yes' : 'no'),
    row('Modified by Hazel', m.modifications),
    row('Required attribution', m.attribution),
    row('License files', `${m.licenseFiles.map((f) => `[\`${f}\`](${f})`).join(', ')} (reviewed ${m.licensesReviewed})`),
    ''
  ]
}

function assetsSection() {
  if (!assets.length) return []
  return [
    '## Background scenes (CC0) — `scene-<id>-<version>.jpg`',
    '',
    'Product-photo backgrounds rendered by Hazel in Blender from CC0 textures (ambientCG) and CC0 HDRIs (Poly Haven) or',
    "Blender's procedural sky. The rendered images are released under **CC0 1.0** — no attribution required; sources are",
    'listed anyway. Commercial use: **yes**. Notice: [`licenses/scenes.txt`](licenses/scenes.txt).',
    '',
    '| File | Bytes | SHA-256 | Sources |',
    '| --- | --- | --- | --- |',
    ...assets.map(
      (a) =>
        `| \`${a.file}\` | ${a.bytes} | \`${a.sha256}\` | ${a.sources.map((s) => `[${s.id}](${s.url})`).join(', ')} |`
    ),
    ''
  ]
}

function musicSection() {
  if (!music.length) return []
  return [
    '## Music library (CC0) — `music-<id>-<version>.m4a`',
    '',
    "60-second excerpts of tracks whose own Free Music Archive page states CC0 1.0 Universal (the exact sentence and an",
    'Internet Archive copy of each page are in `models.json`). Hazel cut, faded, loudness-normalized (−16 LUFS) and encoded',
    'them (AAC-LC 128 kbps). No attribution required; listed anyway. Commercial use: **yes**. Notice:',
    '[`licenses/music.txt`](licenses/music.txt).',
    '',
    '| File | Track | Bytes | SHA-256 | Source |',
    '| --- | --- | --- | --- | --- |',
    ...music.map(
      (t) =>
        `| \`${t.file}\` | ${t.title} — ${t.artist} | ${t.bytes} | \`${t.sha256}\` | [page](${t.sourceUrl}), [archive](${t.sourceArchiveUrl}) |`
    ),
    ''
  ]
}

const TEMPLATE = `## Template for the next file

Copy this section into \`models.json\` as a new entry (fields as above), put the notice in \`licenses/<id>.txt\` (plus the
full license text in \`licenses/\` if it is not there yet), then run \`node tools/notice.mjs\`. Never replace or delete an
asset already in the release — older app versions still download it; a new model file gets a new \`<id>-<version>.aar\`.

\`\`\`markdown
## <Model name> — \`<id>-<version>.aar\`

| | |
| --- | --- |
| id / version | \`<id>\` / <version> |
| File | \`<id>-<version>.aar\` — <bytes> bytes |
| SHA-256 | \`<sha256>\` |
| Used for | <feature> |
| Source | <repository URL>, commit \`<sha>\` |
| Weights | <file name, sha256> |
| Paper | <authors, title, venue year> |
| Code license | \`<SPDX>\` |
| Weights license | \`<SPDX>\` |
| Training data | <dataset> — \`<SPDX or LicenseRef-research-only>\` (<URL>) |
| Commercial? | **yes / gray / no** — <reason> |
| Free feature only | yes / no |
| Modified by Hazel | <conversion, quantization, other changes> |
| Required attribution | <copyright line, dataset credit> |
| License files | [\`licenses/<id>.txt\`](licenses/<id>.txt) (reviewed <YYYY-MM-DD>) |
\`\`\`
`

const notice = [
  '# Licenses of every file Hazel downloads',
  '',
  '<!-- Generated from models.json by `node tools/notice.mjs` — edit models.json, not this file. -->',
  '',
  'Central license registry for the [`models` release](https://github.com/linhh-phv/hazel-models/releases/tag/models).',
  'One section per file. Machine-readable source of truth: [`models.json`](models.json); full license texts:',
  '[`licenses/`](licenses/). Every package published from 2026-12-08 on also carries its notice inside the archive, as',
  '`<Name>.mlmodelc/LICENSE.txt` (files published earlier keep their original bytes and SHA-256 — their notice is here).',
  '',
  '**Commercial?** `yes` = code, weights and training data all allow commercial use. `gray` = code and weights are',
  'permissive but the training data is research-only / non-commercial and it is unsettled whether that binds trained',
  'weights — Hazel keeps any feature using such a file **free of charge**. `no` = non-commercial license — free features',
  'only. GPL / AGPL / LGPL and research-only licenses on code or weights are not accepted.',
  '',
  ...registry.models.flatMap(section),
  ...assetsSection(),
  ...musicSection(),
  TEMPLATE
].join('\n')

if (errors.length) {
  console.error(errors.join('\n'))
  process.exit(1)
}
const path = join(ROOT, 'NOTICE.md')
if (process.argv.includes('--check')) {
  if (readFileSync(path, 'utf8') !== notice) {
    console.error('NOTICE.md is stale — run: node tools/notice.mjs')
    process.exit(1)
  }
  console.log(`ok — ${registry.models.length + assets.length + music.length} files`)
} else {
  writeFileSync(path, notice)
  console.log(`NOTICE.md — ${registry.models.length + assets.length + music.length} files`)
}
