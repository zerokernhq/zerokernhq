import sharp from 'sharp'
import { readFileSync, writeFileSync } from 'node:fs'
const mark = readFileSync('public/brand/mark.svg', 'utf8')
const warm = mark.replaceAll('#faf7f3', '#ff6a19')
for (const shape of ['circle', 'square']) {
  const bg = shape === 'circle' ? '<circle cx="512" cy="512" r="512"/>' : '<rect width="1024" height="1024"/>'
  const icon =
    '<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" fill="#ff6a19">' +
    bg +
    warm.replace('<svg ', '<svg x="166" y="166" width="692" height="692" ') +
    '</svg>'
  const image = sharp(Buffer.from(icon))
  const path = (shape === 'square' ? 'public/brand/' : 'art/brand/') + shape
  await image.clone().webp({ lossless: true, effort: 6 }).toFile(path + '.webp')
  if (shape === 'square') image.resize(180).png({ compressionLevel: 9 })
  await image.toFile(path + '.png')
}
writeFileSync(
  'public/favicon.svg',
  warm.replaceAll('#141311', '#ff6411').replace('fill="#ff6a19"', 'fill="#141311"')
)
for (const [name, size, thumb] of [
  ['crew', 2042, 1440],
  ['pocket', 824, 640],
  ['pip', 760, 460],
  ['fizz', 760, 460],
  ['mote', 760, 460]
]) {
  const image = sharp('art/' + name + '.png')
  await image
    .clone()
    .resize(size)
    .avif({ quality: 52, effort: 4 })
    .toFile('public/mascots/' + name + '.avif')
  await image
    .clone()
    .resize(thumb)
    .avif({ quality: 51, effort: 4 })
    .toFile('public/mascots/' + name + '-small.avif')
}

await sharp('art/peace.png')
  .resize(600)
  .avif({ quality: 53, effort: 4 })
  .toFile('public/mascots/peace.avif')
