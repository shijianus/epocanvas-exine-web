import { defineConfig } from 'vite';
export default defineConfig({build:{ssr:'adapters/production/node/inherited-fd-transport.ts',target:'node24',outDir:'build/native-transport',emptyOutDir:false,rolldownOptions:{output:{entryFileNames:'inherited-fd-transport.mjs'}}}});
