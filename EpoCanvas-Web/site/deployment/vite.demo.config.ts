import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
export default defineConfig({root:'site/demo',publicDir:false,base:'/demo/',plugins:[react(),tailwindcss()],build:{outDir:'../../build/demo',emptyOutDir:true,target:'es2022',sourcemap:false}});
