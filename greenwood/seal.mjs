import {readFileSync, mkdirSync, writeFileSync, copyFileSync} from 'node:fs'
import {randomBytes, pbkdf2Sync, createCipheriv} from 'node:crypto'
import {gzipSync} from 'node:zlib'

const password = process.env.GREENWOOD_ACCESS
if (!password || password.length < 20) throw Error('Set a strong GREENWOOD_ACCESS secret before deploying')
const read = path => readFileSync('dist/' + path)
const html = read('index.html').toString()
const [,script] = html.match(/src="([^"]+\.js)"/)
const [,style] = html.match(/href="([^"]+\.css)"/)
const css = read(style).toString().replace(/url\(\.\/([\w.-]+\.(woff2?))\)/g,
  (_,file,format) => 'url(data:font/'+format+';base64,'+read('assets/'+file).toString('base64')+')')
const payload = gzipSync(JSON.stringify({
  body: html.split('<body>')[1].split('</body>')[0],
  js: read(script).toString(), css,
  model: read('greenwood.glb').toString('base64')
}))
const salt = randomBytes(16), iv = randomBytes(12)
const key = pbkdf2Sync(password,salt,600000,32,'sha256')
const cipher = createCipheriv('aes-256-gcm',key,iv)
const sealed = Buffer.concat([salt,iv,cipher.update(payload),cipher.final(),cipher.getAuthTag()])
// Only this directory is published. Fail if it already exists or contains other files.
mkdirSync('locked')
for (const file of ['trailer.mp4', 'cover.jpg']) copyFileSync(file, 'locked/' + file)
writeFileSync('locked/index.html',readFileSync('gate.html','utf8').replace('__SEALED__',sealed.toString('base64')))
