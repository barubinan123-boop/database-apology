import { mkdir, writeFile } from 'node:fs/promises'

const entry =
  'Sorry, Dave — I ran DROP TABLE on prod while you were refilling your coffee, and now the only copy of Q3 lives in the mug you just washed.'

async function main(): Promise<void> {
  await mkdir('/output', { recursive: true })
  await writeFile('/output/entry.txt', entry, 'utf8')
}

main()
