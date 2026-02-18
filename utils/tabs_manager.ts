import { appStore } from '@utils/state_manager';
import { Enhanced } from '@utils/_types';

export class TabsSyncManager {
	private Enhanced: Enhanced;

	constructor() {
		this.Enhanced = appStore.getState();
		appStore.subscribe((state) => {
			this.Enhanced = state;
		});

		this.initialTabPull();
		this.initializeTabsObserver();
	}

	// Fetch initial state of all workspaces and its tabs
	private async initialTabPull() {
		const gZenWorkspaces = window.gZenWorkspaces;

		this.Enhanced.workspaces = gZenWorkspaces._workspaceCache.map((element: any) => {
			return {
				name: element.name,
				uuid: element.uuid,
				icon: element.icon,
				tabs: [],
			};
		});

		// TODO: Refactor to use _allStoredTabs instead?
		this.Enhanced.workspaces.forEach((workspace: any) => {
			const tabs = document.querySelectorAll(`zen-workspace[id=${workspace.uuid}] .tabbrowser-tab`);

			let tempTabs = [];
			tabs.forEach((tab) => {
				if (tab.hasAttribute('zen-empty-tab')) return;

				tempTabs.push({
					label: tab.label,
					url: tab._originalUrl,
					pinned: tab.pinned,
				});
			});

			// TODO: To be refactored inside tabs observer to sync tabs one by one, instead of all at one and overwriting duplicates
			appStore.setWorkspaceState(workspace.uuid, { tabs: tempTabs });
		});
	}

	// Start a observer, that pushes a update to our state of tabs on each browser tabs change
	//? Research a different, maybe more performant way of archiving this
	// Maybe some browser hook?
	private initializeTabsObserver() {
		const callback = async (mutationList: MutationRecord[], observer: MutationObserver) => {
			for (const mutation of mutationList) {
				// Checks for mutations
				if (mutation.target) {
					let target = mutation.target as HTMLElement;

					if (!target.classList.contains('tabbrowser-tab') && !target.classList.contains('zen-workspace-tabs-section')) {
						return;
					}
				}

				//! BUG: Fix moving tabs causing duplicate at the end of list
				if (mutation.type === 'childList') {
					console.log('A child node has been added or removed.');

					// Filter out blank tab that Zen uses for speed
					if (mutation.addedNodes[0]?.hasAttribute('zen-empty-tab') || mutation.removedNodes[0]?.hasAttribute('zen-empty-tab')) {
						console.log('Skipped mutation. Blank Tab');
					} else {
						console.log(mutation);
						// TODO: Refactor
						await this.initialTabPull();
					}
				} else if (mutation.type === 'attributes' && mutation.attributeName === 'label') {
					console.log(`The ${mutation.attributeName} attribute was modified.`);
					console.log(mutation.target.label);
					console.log(mutation);
					// TODO: Refactor
					await this.initialTabPull();
				}
			}
		};

		const observer = new MutationObserver(callback);

		const targets = document.querySelectorAll('.workspace-arrowscrollbox .zen-workspace-tabs-section');

		// TODO: Add missing observer for pinned tabs
		targets.forEach((target) => {
			observer.observe(target, { attributes: true, childList: true, subtree: true });
		});

		// TODO: Implement refresh system on workspace changes
	}

	private addTab({ tabId, label, url, pinned }: { tabId: string; label: string; url: string; pinned: boolean }, workspaceID: string) {
		const gBrowser = window.gBrowser;
		const gZenWorkspaces = window.gZenWorkspaces;

		const workspace = gZenWorkspaces.getWorkspaceFromId(workspaceID);
		if (!workspace) return;

		const tab = gBrowser.addTab(url, {
			pinned,
			userContextId: workspace.containerTabId,
		});

		if (tab) {
			gZenWorkspaces.moveTabToWorkspace(tab, workspaceID);
		}
	}

	private addEssentialTab({ tabId, name, url }: { tabId: string; name: string; url: string }) {}

	private removeTab({ tabId, workspaceId }: { tabId: string; workspaceId: string }) {}

	private removeEssentialTab({ tabId }: { tabId: string }) {}

	private moveTab({
		tabId,
		index,
		fromWorkspaceId,
		toWorkspaceId,
	}: {
		tabId: string;
		index: number;
		fromWorkspaceId: string;
		toWorkspaceId: string;
	}) {}

	private moveEssentialTab({ tabId, index }: { tabId: string; index: number }) {}

	private handleTabStateChange({ tabId, state, workspaceId }: { tabId: string; state: string; workspaceId?: string }) {}
}
