import {artwork} from '../../scripts/web-symbols.mjs';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import fs from 'node:fs';
import {sourceIdentity} from '../../scripts/source-identity.mjs';
if(process.env.ECCP_PRODUCT_PROFILE==='production')throw Error('BLOCKED_BY_R29: §31.3 NC-003 forbids production Web artifacts.');
export default defineConfig({root:'products/web',publicDir:false,base:'./',plugins:[react(),tailwindcss(),{name:'local-only-csp',transformIndexHtml(html){return html.replace('<body>', '<body>'+artwork()).replace('<meta charset="UTF-8"/>',`<meta charset="UTF-8"/><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self'; font-src 'self'; connect-src 'self'; object-src 'none'; frame-src 'none'; base-uri 'none'; form-action 'none'; worker-src 'none'; media-src 'none'"/>`);}},{name:'standalone-product-assets',closeBundle(){fs.cpSync('public/assets','build/web/assets',{recursive:true});fs.writeFileSync('build/web/build-identity.json',JSON.stringify(sourceIdentity(),null,2)+'\n');}}],build:{outDir:'../../build/web',emptyOutDir:true,target:'es2022',sourcemap:false}});
