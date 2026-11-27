import { copyFile, mkdir } from 'node:fs/promises'

for (const path of ['loadoutize', 'ldtize']) {
  const directory = new URL(`../dist/project/${path}/`, import.meta.url)
  await mkdir(directory, { recursive: true })
  await copyFile(new URL('../dist/index.html', import.meta.url), new URL('index.html', directory))
}

await copyFile(new URL('../dist/index.html', import.meta.url), new URL('../dist/404.html', import.meta.url))
