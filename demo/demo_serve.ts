import { serve, file } from 'bun';
import { extname } from 'path';

const BASE_DIR = 'build_demo';
const PORT = 3000;

const MIME_TYPES: Record<string, string> = {
	'.html': 'text/html',
	'.js': 'text/javascript',
	'.css': 'text/css',
	'.json': 'application/json',
	'.png': 'image/png',
	'.jpg': 'image/jpeg',
	'.gif': 'image/gif',
	'.svg': 'image/svg+xml',
	'.ico': 'image/x-icon',
};

serve({
	port: PORT,
	async fetch(req) {
		const url = new URL(req.url);
		let path = url.pathname;
		if (path === '/') path = '/index.html';

		const asset = file(`${BASE_DIR}${path}`);
		console.log('🚀 ~ asset:', asset);

		if (await asset.exists()) {
			const contentType = MIME_TYPES[extname(path)] || asset.type;
			return new Response(asset, { headers: { 'Content-Type': contentType } });
		}

		return new Response('Not Found', { status: 404 });
	},

	development: true
});

console.log(`Server listening on http://localhost:${PORT}`);
