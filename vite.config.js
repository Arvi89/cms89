import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import { copyFile } from 'node:fs/promises';

export default defineConfig({
    publicDir: false,
    plugins: [svelte(),{
        name:'publish-document-styles',
        async closeBundle() {
            await copyFile('frontend/editor/styles/document.css','public/document.css');
        },
    }],
    build: {
        outDir: 'public/editor',
        emptyOutDir: true,
        lib: {
            entry: 'frontend/cms/main.js',
            formats: ['es'],
            fileName: () => 'editor.js',
            cssFileName: 'editor',
        },
    },
});
