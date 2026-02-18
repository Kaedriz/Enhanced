import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import Icons from 'unplugin-icons/vite'
import path from "node:path"

// export default defineConfig({})

export default defineConfig({
	plugins: [
		svelte(),
		Icons({
			compiler: 'svelte',
		}),
	],
	resolve: {
		alias: {
			'@': path.resolve(__dirname.replace('demo', ''), './'),
			"@components": path.resolve(__dirname.replace('demo', ''), './components'),
			"@utils": path.resolve(__dirname.replace('demo', ''), './utils'),
			"@modules": path.resolve(__dirname.replace('demo', ''), './modules'),
		}
	},
	build: {
		outDir: 'build_demo',
		rollupOptions: {
			input: 'demo/demo_settings_panel.html',
		},
		minify: false,
		cssCodeSplit: false
	},
});
