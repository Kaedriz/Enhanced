import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import Icons from 'unplugin-icons/vite'
import path from "node:path"

export default defineConfig({
	plugins: [
		svelte(),
		Icons({
			compiler: 'svelte',
		}),
	],
	resolve: {
		alias: {
			'@': path.resolve(__dirname, './'),
			"@components": path.resolve(__dirname, './components'),
			"@utils": path.resolve(__dirname, './utils'),
			"@modules": path.resolve(__dirname, './modules'),
		}
	},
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
