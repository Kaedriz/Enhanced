import { $ } from 'bun';
import { watch } from 'fs';

async function build() {
	await $`bunx --bun vite build --config demo/vite_demo.config.js && mv build_demo/demo/demo_settings_panel.html build_demo/index.html && rm -r build_demo/demo`;
}

try {
	await build();
} catch (error) {
	console.error(error);
}

if (Bun.argv[2] == '--watch') {
	const watcher = watch(import.meta.dir.replace('/demo', ''), { recursive: true }, async (event, filename) => {
		if (
			filename?.includes('build_demo/') ||
			filename?.includes('build/') ||
			filename?.includes('node_modules') ||
			filename == 'temp' ||
			filename?.includes('.git')
		)
			return;

		console.log(`${new Date().toLocaleTimeString()} Detected ${event} in ${filename}`);

		try {
			await build();
		} catch (error) {
			console.error(error);
		}
	});
	process.on('SIGINT', () => {
		// close watcher when Ctrl-C is pressed
		console.log('Closing watcher...');
		watcher.close();

		process.exit(0);
	});
}
