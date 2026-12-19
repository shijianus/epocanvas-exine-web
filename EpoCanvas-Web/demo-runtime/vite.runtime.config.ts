import { defineConfig } from 'vite';
import {sourceIdentity} from '../scripts/source-identity.mjs';
const identity=sourceIdentity();
export default defineConfig({define:{__PRODUCT_IDENTITY__:JSON.stringify(identity)},build:{ssr:'demo-runtime/server/node.ts',target:'node24',outDir:'build/runtime',emptyOutDir:true,rolldownOptions:{output:{entryFileNames:'test-server.mjs'}}}});
