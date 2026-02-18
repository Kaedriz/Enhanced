// @ts-ignore: Imported at runtime
import * as UC_API from 'chrome://userchromejs/content/uc_api.sys.mjs';

import SettingsPanel from '@/core/settings_panel';
import { CoreFeatures } from '@/core/core_features';
import { debounce } from '@utils/helpers';
import type { Enhanced } from '@utils/_types';
import { TabsSyncManager } from '@utils/tabs_manager';
import { appStore } from '@utils/state_manager';
import LoggerManager from '@utils/logger';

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

const Enhanced = appStore.getState();

console.log('[Enhanced] Starting!');
const Logger = new LoggerManager('Core');
Logger.info('Starting!');

const content = document.querySelector('#tabbrowser-tabbox');

// Update global positions whenever Zen's size changes (tabbar collapse counts too, amazingly)
window.addEventListener('resize', debounce(update_positions));

// Tab Preview position updater
const tab_preview = document.querySelector('#tab-preview-panel') as HTMLElement;
if (tab_preview) {
	tab_preview.addEventListener('popuppositioned', () => {
		const positions = tab_preview.getBoundingClientRect();
		tab_preview.style.setProperty('--width', `${positions.width}px`);
		tab_preview.style.setProperty('--height', `${positions.height}px`);
		tab_preview.style.setProperty('--top', `${positions.top}px`);
		tab_preview.style.setProperty('--left', `${positions.left}px`);
	});
}

UC_API.Runtime.startupFinished().then(async () => {
	// Wait a bit for gBrowser to appear
	await new Promise((res) => setTimeout(res, 2000));

	// Only current workspace tabs
	// gBrowser.tabs;

	// Enhanced.workspaces = (await ZenWorkspacesStorage.getWorkspaces()).map((element: any) => {
	// 	return {
	// 		name: element.name,
	// 		uuid: element.uuid,
	// 		icon: element.icon,
	// 		tabs: [],
	// 	};
	// });

	// Enhanced.workspaces.forEach((workspace: any) => {
	// 	const tabs = document.querySelectorAll(`zen-workspace[id=${workspace.uuid}] .tabbrowser-tab`);

	// 	let tempTabs = [];
	// 	tabs.forEach((tab) => {
	// 		tempTabs.push({
	// 			label: tab.label,
	// 			url: tab._originalUrl,
	// 			pinned: tab.pinned,
	// 		});
	// 	});

	// 	// TODO: To be refactored inside tabs observer to sync tabs one by one, instead of all at one and being redundant
	// 	appStore.setState((prevState) => {
	// 		let tempWorkspaces = Enhanced.workspaces;

	// 		Enhanced.workspaces.filter((workspace) => workspace.uuid == 'e0b9491a-f496-440e-a0dd-f19d911fb636').tabs = tempTabs;

	// 		return { workspaces: tempWorkspaces };
	// 	});
	// });

	console.log('Enhanced', Enhanced);
	// console.log('🚀 ~ gBrowser.tabs:', gBrowser.tabs);

	new CoreFeatures();

	// Start observing tabs state
	const tabsManager = new TabsSyncManager();
	const settingsPanel = new SettingsPanel(Enhanced);
});

console.log('[Enhanced] End!');
