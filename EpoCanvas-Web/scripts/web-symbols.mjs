// Compile only local artwork into the initial document. No asynchronous <use> fetches.
import fs from 'node:fs'
export function artwork(){
 const a='public/assets/'
 const frozen=fs.readFileSync(a+'original/icons.svg','utf8')
 const symbols=[]
 for(const folder of ['extensions','folio']){
  for(const name of fs.readdirSync(a+folder).sort()){
   if(!name.endsWith('.svg'))continue
   const body=fs.readFileSync(a+folder+'/'+name,'utf8').match(/<g id="icon"([\s\S]+)<\/g>/)
   if(body) symbols.push('<symbol id="ec-icon-'+name.slice(0,-4)+'" viewBox="0 0 24 24"><g'+body[1]+'</g></symbol>')
  }
 }
 return frozen.replace('</defs>',symbols.join('')+'</defs>').replace('<svg ','<svg id="ec-artwork" hidden ')
}
