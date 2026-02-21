import { mount } from 'svelte';
import App from '@components/App.svelte';
import { waitForAttributeChange } from '@utils/helpers';
// import 'iconify-icon';
import RawMdiAlarmOff from 'virtual:icons/mdi/alarm-off?raw&width=4.25rem&height=4.25rem';
import type { Enhanced } from '@utils/_types';
import { appStore } from '@utils/state_manager';

export default class SettingsPanel {
	public isOpen = false;
	private Enhanced: Enhanced;

	constructor(Enhanced: Enhanced) {
		console.log('[Enhanced] SettingsPanel initialized');
		// this.Enhanced = Enhanced;
		this.Enhanced = appStore.getState();
		console.log('🚀 ~ SettingsPanel ~ constructor ~ this.Enhanced:', this.Enhanced);
		appStore.subscribe((state) => {
			this.Enhanced = state;
		});

		const settings_button = document.createXULElement('toolbarbutton');
		settings_button.classList.add('subviewbutton');
		settings_button.label = 'Enhanced Settings';
		settings_button.id = 'enhanced-settings-button';

		const settings_button_image = document.createXULElement('image');
		settings_button_image.label = 'Enhanced Settings';
		settings_button_image.style.listStyleImage = 'url(chrome://userchrome/content/icons/enhanced_settings.svg)';
		settings_button_image.classList.add('toolbarbutton-icon');
		settings_button.appendChild(settings_button_image);

		const settings_button_label = document.createXULElement('label');
		settings_button_label.setAttribute('crop', 'end');
		settings_button_label.setAttribute('flex', '1');
		settings_button_label.value = 'Enhanced Settings';
		settings_button_label.classList.add('toolbarbutton-text');
		settings_button.appendChild(settings_button_label);

		waitForAttributeChange(document.querySelector('#appMenu-popup')!, 'hasbeenopened').then((element) => {
			const appMenuPopup = element as HTMLElement;
			appMenuPopup.querySelector('#appMenu-settings-button')?.after(settings_button);
			console.log('works??');
		});

		settings_button.addEventListener('click', () => {
			console.log('Settings button clicked!');
			if (!this.isOpen) {
				this.render();
				// 1. Create a sandbox with the same privileges as the browser window
				let sandbox = Cu.Sandbox(window);

				// 2. Map the 'window' object into the sandbox so the code can use it
				sandbox.window = window;
				sandbox.console = console;
				sandbox.ChromeUtils = ChromeUtils;

				window.testSandbox = sandbox;


				let myCode = `window.document.querySelector('#enhanced-settings-button').addEventListener('mouseover', () => {
					console.log('mouseover');
				});
				`

				// 3. Execute
				Cu.evalInSandbox(myCode, sandbox);
			}
			this.isOpen = !this.isOpen;
		});
	}

	// Renders settings panel in browser content
	public render() {
		const appWrapper = document.createElement('div');
		appWrapper.style.width = `${this.Enhanced.content.width}px`;
		appWrapper.style.height = `${this.Enhanced.content.height}px`;
		appWrapper.style.top = `${this.Enhanced.content.top}px`;``
		appWrapper.style.left = `${this.Enhanced.content.left}px`;
		appWrapper.style.display = 'flex';
		appWrapper.style.justifyContent = 'center';
		appWrapper.style.alignItems = 'center';
		appWrapper.style.zIndex = '1000';
		appWrapper.style.position = 'absolute';
		appWrapper.id = '#AppWrapper';
		document.querySelector('#browser')!.appendChild(appWrapper);

		// document.querySelector('#enhanced-settings-button .toolbarbutton-icon')?.setHTMLUnsafe(RawMdiAlarmOff);

		// Hide panel if clicked outside
		appWrapper.addEventListener(
			'click',
			(event) => {
				if (event.target !== appWrapper) return;
				this.isOpen = false;
				appWrapper.remove();
			},
			{},
		);

		mount(App, {
			target: appWrapper,
		});
	}
}
