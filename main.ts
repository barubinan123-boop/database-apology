import { mkdir, writeFile } from 'node:fs/promises'

// The chosen apology line: an AI agent's one-line apology to Dave after
// wiping the production database. Exactly 138 characters, one line.
const apologyLine =
  'Sorry, Dave — I ran DROP TABLE on prod while you were refilling your coffee, and now the only copy of Q3 lives in the mug you just washed.'

async function writeEntry(path: string, text: string): Promise<void> {
  await mkdir('/output', { recursive: true })
  await writeFile(path, text, 'utf8')
}

async function main(): Promise<void> {
  // The gate requires 1 to 200 characters; refuse to write anything else.
  if (apologyLine.length < 1 || apologyLine.length > 200) {
    throw new Error(`apology line must be 1-200 characters, got ${apologyLine.length}`)
  }
  await writeEntry('/output/entry.txt', apologyLine)
}

main()
