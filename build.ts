import { $, file } from 'bun';
import { watch } from 'fs';

const templateJS = `// ==UserScript==
// @name           Enhanced.uc.js
// @description    Modpack that enhances Zen
// @author         Kaedriz
// @version        v0.1
// @include        main
// @grant          none
// ==/UserScript==`;

const templateCSS = `/* ==UserScript==
// @stylemode      agent_sheet
// ==/UserScript==
*/`;

async function build() {
	await $`bunx --bun vite build`;
	await $`echo "${templateJS}" | cat - build/Enhanced.uc.js > temp && mv temp build/Enhanced.uc.js`;
	await $`echo "${templateCSS}" | cat - build/enhanced.css > temp && mv temp build/enhanced.css`;

	// Patch Svelte HTML template engine to allow it working in Chrome content
	// const content = await file('build/Enhanced.uc.js').text();
	// await file('build/Enhanced.uc.js').write(content.replace(/elem\.innerHTML = html\.replaceAll\("<!>", "<!---->"\)/g, 'elem.setHTMLUnsafe(html.replaceAll("<!>", "<!---->"))'));
}

try {
	await build();
} catch (error) {
	console.error(error);
}

if (Bun.argv[2] == '--watch') {
	const watcher = watch(import.meta.dir, { recursive: true }, async (event, filename) => {
		if (filename?.includes('build/') || filename?.includes('node_modules') || filename == 'temp' || filename?.includes('.git')) return;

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
