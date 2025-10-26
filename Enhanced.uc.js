// ==UserScript==
// @name           Enhanced.uc.js
// @description    Modpack that enhances Zen
// @author         Kaedriz
// @version        v0.1
// @include        main
// @grant          none
// ==/UserScript==

function update_positions() {
	Enhanced.window.width = window.innerWidth;
	Enhanced.window.height = window.innerHeight;
	Enhanced.content.width = content.offsetWidth;
	Enhanced.content.height = content.offsetHeight;

	const content_positions = content.getBoundingClientRect();
	Enhanced.content.top = content_positions.top;
	Enhanced.content.left = content_positions.left;

	document.documentElement.style.setProperty("--window-width", `${Enhanced.window.width}px`);

	console.log('RESIZED WINDOW');
	console.log(Enhanced);
}

const Enhanced = {
	window: {
		width: window.innerWidth,
		height: window.innerHeight
	},
	content: {
		width: 0,
		height: 0,
		top: 0,
		left: 0
	}
}

function debounce(func, timeout = 1000) {
	let timer;
	return (...args) => {
		clearTimeout(timer);
		timer = setTimeout(() => { func.apply(this, args); }, timeout);
	};
}

console.log('[Enhanced] Starting!');

const content = document.querySelector('#tabbrowser-tabbox');

// Update global positions whenever Zen's size changes (tabbar collapse counts too, amazingly)
window.addEventListener('resize', debounce(update_positions));

// Tab Preview position updater
const tab_preview = document.querySelector('#tab-preview-panel')
tab_preview.addEventListener('popuppositioned', () => {
	const positions = tab_preview.getBoundingClientRect();
	tab_preview.style.setProperty("--width", `${positions.width}px`)
	tab_preview.style.setProperty("--height", `${positions.height}px`)
	tab_preview.style.setProperty("--top", `${positions.top}px`)
	tab_preview.style.setProperty("--left", `${positions.left}px`)
})


console.log('[Enhanced] End!');
