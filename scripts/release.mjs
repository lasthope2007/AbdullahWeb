// Optional, separate from the offline build. Supply a local folder or fetch both public files.
import { createHash } from 'node:crypto'
import { readFileSync, createReadStream } from 'node:fs'
import { join } from 'node:path'
import assert from 'node:assert/strict'
import { release, assetURL } from '../src/data/release.ts'

const dir = process.argv[2]
const project = JSON.parse(readFileSync('src/content/projects/' + release.slug + '.json', 'utf8'))
for (const {type, bytes, sha256} of release.files) {
  const url = assetURL(project.github, type)
  assert.equal(new URL(url).origin, 'https://github.com')
  for (const prefix of ['', 'en/']) {
    const html = readFileSync('dist/' + prefix + 'projects/' + release.slug + '/index.html', 'utf8')
    assert(html.includes('href="' + url + '"') && html.includes(sha256))
  }
  const hash = createHash('sha256')
  let size = 0
  let body
  if (dir) body = createReadStream(join(dir, new URL(url).pathname.split('/').at(-1)))
  else {
    const response = await fetch(url, {signal: AbortSignal.timeout(180000)})
    assert.equal(response.status, 200)
    body = response.body
  }
  for await (const chunk of body) {
    size += chunk.length
    assert(size <= bytes)
    hash.update(chunk)
  }
  assert.equal(size, bytes)
  assert.equal(hash.digest('hex'), sha256)
  console.log(type, release.version, bytes, 'bytes, SHA-256 OK')
}
