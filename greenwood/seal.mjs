import {readFileSync, mkdirSync, writeFileSync, copyFileSync} from 'node:fs'
import {randomBytes, pbkdf2Sync, createCipheriv, createDecipheriv} from 'node:crypto'
import {gzipSync, gunzipSync} from 'node:zlib'

const password = process.env.GREENWOOD_ACCESS
if (!password || password.length < 20) throw Error('Set GREENWOOD_ACCESS before packaging')
const key = salt => pbkdf2Sync(password,salt,600000,32,'sha256')
const check = html => {
  for(const id of ['menuNew','menuResume','roadmap','labOpen','level']){
    if(!html.includes('id="'+id+'"')) throw Error('Missing campaign menu or game controls')
  }
}

// Run --pack locally after building the offline edition. Only commit the encrypted file.
if (process.argv[2] === '--pack') {
  const html = readFileSync('../Castleforge-Greenwood.html')
  check(html)
  const salt = randomBytes(16), iv = randomBytes(12)
  const cipher = createCipheriv('aes-256-gcm',key(salt),iv)
  writeFileSync('campaign.bin',Buffer.concat([salt,iv,cipher.update(gzipSync(html)),cipher.final(),cipher.getAuthTag()]))
} else {
  // Fail deployment before replacing the live site if the password or package is wrong.
  const sealed = readFileSync('campaign.bin')
  const decipher = createDecipheriv('aes-256-gcm',key(sealed.subarray(0,16)),sealed.subarray(16,28))
  decipher.setAuthTag(sealed.subarray(-16))
  check(gunzipSync(Buffer.concat([decipher.update(sealed.subarray(28,-16)),decipher.final()])))
  const dir = process.argv[2] || 'locked'
  mkdirSync(dir)
  for(const file of ['trailer.mp4','cover.jpg']) copyFileSync(file,dir+'/'+file)
  writeFileSync(dir+'/index.html',readFileSync('gate.html','utf8').replace('__SEALED__',sealed.toString('base64')))
}
