import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const repositoryRoot = fileURLToPath(new URL('..', import.meta.url));
const artifactSource = fileURLToPath(new URL('../App.tsx', import.meta.url));

const rewriteMetaArtifactImports = {
  name: 'rewrite-meta-artifact-image-imports',
  enforce: 'pre',
  transform(code, id) {
    if (id.split('?')[0] !== artifactSource) return null;
    return code.replace(
      /container:\/\/\/mnt\/data\/src\/assets\/([^'"\s]+?)(?=['"])/g,
      (_match, filename) => `./${filename}`,
    );
  },
};

export default defineConfig({
  root: fileURLToPath(new URL('.', import.meta.url)),
  base: './',
  plugins: [rewriteMetaArtifactImports, react()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  server: { fs: { allow: [repositoryRoot] } },
  build: { outDir: 'dist', emptyOutDir: true, assetsDir: 'assets' },
});
