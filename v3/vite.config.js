import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';
const entries=["index","printing","shipping","digital","packaging","contact","privacy"];
export default defineConfig(({isSsrBuild})=>({base:'./',plugins:[react()],build:isSsrBuild?{emptyOutDir:true}:{rollupOptions:{input:Object.fromEntries(entries.map(name=>[name,fileURLToPath(new URL(name+'.html',import.meta.url))]))}}}));
