import {readFileSync, mkdirSync, writeFileSync, copyFileSync} from 'node:fs'
import {randomBytes, pbkdf2Sync, createCipheriv, createDecipheriv, createHmac} from 'node:crypto'
import {gzipSync, gunzipSync} from 'node:zlib'

const password = process.env.GREENWOOD_ACCESS
if (!password || password.length < 20) throw Error('Set GREENWOOD_ACCESS before packaging')
const key = salt => pbkdf2Sync(password,salt,600000,32,'sha256')
const readerKey = id => createHmac('sha256',password).update('castleforge/reader/'+id).digest()
function wrap(k,bytes){
  const nonce=randomBytes(12)
  const cipher=createCipheriv('aes-256-gcm',k,nonce)
  return Buffer.concat([nonce,cipher.update(bytes),cipher.final(),cipher.getAuthTag()]).toString('base64')
}
const check = html => {
  for(const id of ['menuNew','menuResume','roadmap','labOpen','level']){
    if(!html.includes('id="'+id+'"')) throw Error('Missing campaign menu or game controls')
  }
}

// Run --pack locally after building the offline edition. Only commit the encrypted file.
if (process.argv[2] === '--add-reader') {
  // Register locally. Only the random identifier and encrypted reader key are stored.
  const code=readFileSync(0,'utf8').replace(/\r?\n$/,'')
  if(!code || code===password) throw Error('Provide a separate reader password on stdin')
  const readers=JSON.parse(readFileSync('readers.json','utf8'))
  const id=randomBytes(16).toString('base64')
  const k=pbkdf2Sync(code,Buffer.from(id,'base64'),600000,32,'sha256')
  readers.push({id,box:wrap(k,readerKey(id))})
  writeFileSync('readers.json',JSON.stringify(readers,null,2)+'\n')
} else if (process.argv[2] === '--pack') {
  const html = readFileSync(process.argv[3] || '../Castleforge-Greenwood.html')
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
  const contentKey=key(sealed.subarray(0,16))
  const grants=JSON.parse(readFileSync('readers.json','utf8')).map(({id,box})=>{
    if(Buffer.from(id,'base64').length!==16||Buffer.from(box,'base64').length!==60)throw Error('Invalid reader record')
    return [id,box,wrap(readerKey(id),contentKey)]
  })
  writeFileSync(dir+'/index.html',readFileSync('gate.html','utf8').replace('__READERS__',()=>JSON.stringify(grants)).replace('__SEALED__',sealed.toString('base64')))
}
