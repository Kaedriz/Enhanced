import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';

export default defineConfig({
	plugins: [
		svelte({})
	],
	build: {
		lib: {
			entry: 'main.js',
			name: 'Enhancer',
			fileName: () => 'Enhanced.uc.js',
			formats: ['iife']
		},
		outDir: 'build',
		rollupOptions: {
			input: 'Enhanced.ts',
		},
		minify: false,
		cssCodeSplit: false
	},
});
