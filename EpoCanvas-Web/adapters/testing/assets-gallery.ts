import manifest from '../../public/assets/asset-manifest.json';
const svgSources=import.meta.glob('../../public/assets/**/*.svg',{query:'?raw',import:'default',eager:true}) as Record<string,string>;
export function publicAssetText(path:string):string{
  if(!manifest.entries.some(e=>e.path===path&&e.path.endsWith('.svg')))throw new Error('Only allowlisted public SVG assets can be inspected.');
  return svgSources[`../../public${path}`]??'';
}
/** Gallery-only clipboard. Input is a manifest path, never user text, plaintext messages or secrets. */
export async function copyPublicSvg(path:string):Promise<void>{
  const source=publicAssetText(path);if(!source)throw new Error('SVG source unavailable.');
  await navigator.clipboard.writeText(source);
}
export interface DownloadEntry {id:string;name:string;path:string;bytes:number;sha256:string;description:string;platform:string;qualification:string;commit:string;}
export interface DownloadManifest {version:string;files:DownloadEntry[];qualification:string;commit:string;}
export async function readDownloadManifest():Promise<DownloadManifest>{
  const response=await fetch('/downloads/product-downloads.json',{credentials:'same-origin',cache:'no-store'});
  if(!response.ok)throw new Error('Download manifest is not available.');
  const data:unknown=await response.json();
  if(typeof data!=='object'||data===null||!('files' in data)||!Array.isArray(data.files))throw new Error('Invalid download manifest');
  for(const file of data.files){if(typeof file!=='object'||file===null||typeof file.id!=='string'||typeof file.name!=='string'||typeof file.description!=='string'||typeof file.path!=='string'||!/^\/downloads\/[a-zA-Z0-9_.-]+$/.test(file.path)||!Number.isSafeInteger(file.bytes)||file.bytes<=0||typeof file.sha256!=='string'||!/^[0-9a-f]{64}$/.test(file.sha256))throw new Error('Invalid manifest file entry');}
  return data as DownloadManifest;
}
