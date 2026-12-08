import { createHash } from 'node:crypto'
import { cp, mkdir, readFile, rm } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'

const source = new URL('../cortes/site/', import.meta.url)
const output = new URL('../build/cortes/', import.meta.url)
const inventory = new URL('../cortes/evidence/assets.json', import.meta.url)
const assets = JSON.parse(await readFile(inventory, 'utf8'))

for (const { file, sha256 } of assets) {
  const bytes = await readFile(new URL(file, source))
  if (createHash('sha256').update(bytes).digest('hex') !== sha256) {
    throw new Error(`Asset integrity check failed for ${file}`)
  }
}
await rm(output, { recursive: true, force: true })
await mkdir(output, { recursive: true })
await cp(source, output, { recursive: true })
console.log(`Verified ${assets.length} source asset records in ${fileURLToPath(output)}`)
