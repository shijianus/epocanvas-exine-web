import {readFileSync,writeFileSync,existsSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {dirname,join} from 'node:path';
const dir=dirname(fileURLToPath(import.meta.url));
const manifest=JSON.parse(readFileSync(join(dir,'parts.json'),'utf8'));
for(const [file,{parts,sha256,size}] of Object.entries(manifest)){
  const payload=Buffer.concat(parts.map(p=>readFileSync(join(dir,p))));
  const target=join(process.cwd(),file);
  if(payload.length!==size||createHash('sha256').update(payload).digest('hex')!==sha256)throw Error(file+' failed integrity check');
  if(existsSync(target)){
    if(!readFileSync(target).equals(payload))throw Error('Refusing to replace '+target);
  } else writeFileSync(target,payload,{flag:'wx'});
  console.log(file,sha256);
}
