import {readFileSync,writeFileSync,existsSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {createHash} from 'node:crypto'
const path=p=>fileURLToPath(new URL('./delivery/'+p,import.meta.url))
const data=Buffer.concat(Array.from({length:6},(_,i)=>readFileSync(path('parts/EpoCanvas-Source.zip.0'+i))))
const hex=b=>createHash('sha256').update(b).digest('hex')
if(hex(data)!=='26402e79880707c0947faaa0d3fcbb1a8ca7f5e061e1c78124322cccdf2e6860') throw Error('Source archive mismatch')
const out=path('EpoCanvas-Source.zip')
if(!existsSync(out)) writeFileSync(out,data,{flag:'wx'})
for (const line of readFileSync(path('SHA256SUMS.txt'),'utf8').trim().split(/\r?\n/)){
 const [hash,file]=line.split('  ')
 if(hex(readFileSync(path(file)))!==hash)throw Error(file+' checksum failed')
 console.log('OK',file)
}
