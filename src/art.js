import sharp from 'sharp'
import {readFileSync,writeFileSync} from 'node:fs'
const mark=readFileSync('public/brand/mark.svg','utf8')
const light=mark.replace('#17151d','#f5f0ff')
for(const shape of ['circle','square']){
  const bg=shape==='circle'?'<circle cx="512" cy="512" r="512"/>':'<rect width="1024" height="1024"/>'
  const icon='<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" fill="#17151d">'+bg+light.replace('<svg ','<svg x="176" y="176" width="672" height="672" ')+'</svg>'
  await sharp(Buffer.from(icon)).png().toFile('public/brand/'+shape+'.png')
}
writeFileSync('public/favicon.svg',light.replace('<g ','<rect width="100" height="100" rx="22" fill="#17151d"/><g transform="translate(10 10) scale(.8)"><g ').replace('</svg>','</g></svg>'))
for(const name of ['origin','drift','echo']){
  await sharp('art/'+name+'.png').webp({quality:90}).toFile('public/'+name+'.webp')
}
