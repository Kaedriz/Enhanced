import { debounce, waitForAttributeChange } from './utils/helpers';
import { init } from './main';

function update_positions() {
	Enhanced.window.width = window.innerWidth;
	Enhanced.window.height = window.innerHeight;
	Enhanced.content.width = content.offsetWidth;
	Enhanced.content.height = content.offsetHeight;

	const content_positions = content.getBoundingClientRect();
	Enhanced.content.top = content_positions.top;
	Enhanced.content.left = content_positions.left;

	document.documentElement.style.setProperty('--window-width', `${Enhanced.window.width}px`);
	document.documentElement.style.setProperty('--window-height', `${Enhanced.window.height}px`);
	document.documentElement.style.setProperty('--content-width', `${Enhanced.content.width}px`);
	document.documentElement.style.setProperty('--content-height', `${Enhanced.content.height}px`);
	document.documentElement.style.setProperty('--content-top', `${Enhanced.content.top}px`);
	document.documentElement.style.setProperty('--content-left', `${Enhanced.content.left}px`);

	console.log('RESIZED WINDOW');
	console.log(Enhanced);
}

const Enhanced = {
	window: {
		width: window.innerWidth,
		height: window.innerHeight,
	},
	content: {
		width: 0,
		height: 0,
		top: 0,
		left: 0,
	},
};

console.log('[Enhanced] Starting!');

const content = document.querySelector('#tabbrowser-tabbox');

// Update global positions whenever Zen's size changes (tabbar collapse counts too, amazingly)
window.addEventListener('resize', debounce(update_positions));

// Tab Preview position updater
const tab_preview = document.querySelector('#tab-preview-panel');
tab_preview.addEventListener('popuppositioned', () => {
	const positions = tab_preview.getBoundingClientRect();
	tab_preview.style.setProperty('--width', `${positions.width}px`);
	tab_preview.style.setProperty('--height', `${positions.height}px`);
	tab_preview.style.setProperty('--top', `${positions.top}px`);
	tab_preview.style.setProperty('--left', `${positions.left}px`);
});

console.log('[Enhanced] Settings button!');
const settings_button = document.createXULElement('toolbarbutton');
settings_button.classList.add('subviewbutton');
settings_button.label = 'Enhanced Settings';
// settings_button.id = "appMenu-settings-button";
settings_button.id = 'enhanced-settings-button';

const settings_button_image = document.createXULElement('image');
settings_button_image.label = 'Enhanced Settings';
settings_button_image.classList.add('toolbarbutton-icon');
settings_button.appendChild(settings_button_image);

const settings_button_label = document.createXULElement('label');
settings_button_label.setAttribute('crop', 'end');
settings_button_label.setAttribute('flex', '1');
settings_button_label.value = 'Enhanced Settings';
settings_button_label.classList.add('toolbarbutton-text');
settings_button.appendChild(settings_button_label);

waitForAttributeChange(document.querySelector('#appMenu-popup'), 'hasbeenopened').then((element) => {
	element.querySelector('#appMenu-settings-button').after(settings_button);
	console.log('dziala??');
});

settings_button.addEventListener('click', () => {
	console.log('Settings button clicked!');
});

const appWrapper = document.createElement('div');
appWrapper.style.width = '300px';
appWrapper.style.zIndex = '1000';
appWrapper.style.position = 'absolute';
appWrapper.id = '#AppWrapper';
document.querySelector('#browser')!.appendChild(appWrapper);

init(appWrapper);

console.log('[Enhanced] End!');
