import { readFile } from 'node:fs/promises'
import { resolve } from 'node:path'

const filePath = resolve('src/data/word-pairs.vi.json')
const rawData = await readFile(filePath, 'utf8')
let pairs

try {
  pairs = JSON.parse(rawData)
} catch (error) {
  throw new Error(`Invalid JSON in ${filePath}: ${error.message}`)
}

if (!Array.isArray(pairs)) {
  throw new Error('Word pairs must be a JSON array.')
}

const normalize = (value) => value
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '')
  .replace(/đ/gi, 'd')
  .toLocaleLowerCase('vi')
  .replace(/\s+/g, ' ')
  .trim()

const ids = new Set()
const pairKeys = new Set()

pairs.forEach((pair, index) => {
  if (!pair || typeof pair !== 'object') throw new Error(`Pair ${index + 1} must be an object.`)
  if (typeof pair.id !== 'string' || !pair.id.trim()) throw new Error(`Pair ${index + 1} has an invalid id.`)
  if (ids.has(pair.id)) throw new Error(`Duplicate pair id: ${pair.id}`)
  ids.add(pair.id)

  if (typeof pair.civilianWord !== 'string' || !pair.civilianWord.trim()) throw new Error(`Pair ${pair.id} has an empty civilianWord.`)
  if (typeof pair.undercoverWord !== 'string' || !pair.undercoverWord.trim()) throw new Error(`Pair ${pair.id} has an empty undercoverWord.`)

  const civilianWord = normalize(pair.civilianWord)
  const undercoverWord = normalize(pair.undercoverWord)
  if (civilianWord === undercoverWord) throw new Error(`Pair ${pair.id} has identical words.`)

  const pairKey = [civilianWord, undercoverWord].sort().join('::')
  if (pairKeys.has(pairKey)) throw new Error(`Duplicate or reversed word pair: ${pair.id}`)
  pairKeys.add(pairKey)
})

console.log(`Validated ${pairs.length} word pairs.`)
