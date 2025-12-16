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
// @name           agent style sheet
// @description    an example for @stylemode directive
// @stylemode      agent_sheet
// ==/UserScript==
*/`;

if (Bun.argv[2] == '--watch') {
	const watcher = watch(import.meta.dir, async (event, filename) => {
		console.log(`Detected ${event} in ${filename}`);

		if(filename == 'build' || filename == 'node_modules' || filename == 'temp' || filename?.includes('.git')) return;

		await $`bunx vite build`;
		await $`echo "${templateJS}" | cat - build/Enhanced.uc.js > temp && mv temp build/Enhanced.uc.js`;
		await $`echo "${templateCSS}" | cat - build/enhanced.css > temp && mv temp build/enhanced.css`;
	});
	process.on('SIGINT', () => {
		// close watcher when Ctrl-C is pressed
		console.log('Closing watcher...');
		watcher.close();

		process.exit(0);
	});
} else {
	await $`bunx vite build`;
	await $`echo "${templateJS}" | cat - build/Enhanced.uc.js > temp && mv temp build/Enhanced.uc.js`;
	await $`echo "${templateCSS}" | cat - build/enhanced.css > temp && mv temp build/enhanced.css`;
}
