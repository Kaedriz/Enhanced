<script lang="ts">
	// import Buttonn from './Buttonn.svelte';
	// import DnD from './DnD.svelte';
	import { appStore } from '@utils/state_manager';

	let Enhanced = $state(appStore.getState());
	appStore.subscribe((state) => {
		Enhanced = state;
	});

	function test(workspaceID: string) {
		alert('testtt');
	}

	// const { PageThumbs } = ChromeUtils.importESModule('resource://gre/modules/PageThumbs.sys.mjs');
	// let canvas = document.querySelector('canvas#thumbnail-test');

	// Example: Capture the currently selected tab
	// async function captureCurrentTab() {
	// 	let tab = gBrowser.selectedTab;
	// 	try {
	// 		await PageThumbs.captureTabPreviewThumbnail(tab, canvas);
	// 		console.log('Thumbnail successfully painted.');
	// 	} catch (e) {
	// 		console.error('Failed to capture thumbnail:', e);
	// 	}
	// }

	// let tabPreview = await tabPreviews.get(gBrowser.selectedTab);
	// console.log('🚀 ~ tabPreview:', tabPreview);
</script>

<div class="app">
test
</div>

<style lang="scss" scoped>
	.app {
		z-index: 1000;
		position: absolute;
		overflow: auto;

		width: 80%;
		height: 80%;

		background-color: rgb(87, 0, 0);
	}
</style>
