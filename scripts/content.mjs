import { readFileSync, statSync, readdirSync } from 'node:fs'
import assert from 'node:assert/strict'
import { parse } from 'yaml'
const read = (file) => readFileSync(file, 'utf8')
const config = parse(read('.pages.yml'))
const entries = config.content.flatMap((c) => c.items ?? [c])
const home = JSON.parse(read('src/data/home.json'))
const ids = new Set()
for (const m of config.media) {
  assert.equal(m.input, 'public' + m.output)
  assert(statSync(m.input).isDirectory())
}
function validate(fields, data) {
  for (const item of fields) {
    const field = { ...config.components[item.component], ...item }
    assert(field.type && field.label, field.name)
    const val = data[field.name]
    if (field.required) assert(val != null && val !== '', 'Missing ' + field.name)
    if (val == null || val === '') continue
    if (field.list) assert(Array.isArray(val))
    for (const value of field.list ? val : [val]) {
      if (field.pattern) assert(new RegExp(field.pattern.regex).test(value), field.name)
      if (field.type === 'object') validate(field.fields, value)
      if (field.type === 'select') assert(field.options.values.some((v) => v.value === value))
      if (field.type === 'image') {
        const media = config.media.find((m) => m.name === field.options.media)
        assert(value.startsWith(media.output + '/'), value)
        assert(statSync('public' + value).isFile())
      }
    }
  }
}
for (const entry of entries) {
  assert(!ids.has(entry.name))
  ids.add(entry.name)
  const files =
    entry.type === 'file'
      ? [entry.path]
      : readdirSync(entry.path)
          .filter((n) => /\.(md|json)$/.test(n))
          .map((n) => entry.path + '/' + n)
  const slugs = new Set()
  for (const file of files) {
    const raw = read(file)
    const [, front, body] = raw.split(/^---\s*$/m)
    const data = file.endsWith('.json') ? JSON.parse(raw) : { ...parse(front), body: body?.trim() }
    validate(entry.fields, data)
    if (data.slug) {
      assert(!slugs.has(data.slug), 'Duplicate slug: ' + data.slug)
      slugs.add(data.slug)
    }
    if (data.draft === true || data.visible === false || home[entry.name]?.visible === false) continue
    if (data.date && data.updated) assert(new Date(data.updated) >= new Date(data.date))
  }
}
for (const id of [
  'site',
  'profile',
  'home',
  'skills',
  'projects',
  'experience',
  'posts',
  'achievements',
])
  assert(ids.has(id))
assert(read('README.md').includes('https://app.pagescms.org/github/lasthope2007/AbdullahWeb'))
const workflow = parse(read('.github/workflows/deploy.yml'))
assert(workflow.on.push.branches.includes('main') && workflow.jobs.deploy.needs === 'build')
console.log('Checked ' + ids.size + ' CMS sources, media paths and deployment settings.')
