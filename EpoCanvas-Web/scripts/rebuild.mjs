import { build, preview } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'node:path';
if (process.env.ECCP_PRODUCT_PROFILE === 'production')
  throw Error('NC-003: production Web prohibited');
for (const mode of ['isolated', 'integration']) {
  const cfg = {
    configFile: false,
    root: resolve('products/web/rebuild'),
    base: './',
    publicDir: false,
    mode,
    plugins: [react()],
    build: {
      outDir: resolve('dist', mode),
      emptyOutDir: true,
      target: 'es2022',
    },
    preview: {
      host: '127.0.0.1',
      port: Number(process.env.PORT || 4186),
      strictPort: true,
    },
  };
  if (process.argv[2] === 'build') await build(cfg);
  else if (mode === (process.env.ARTIFACT || 'isolated'))
    (await preview(cfg)).printUrls();
}
