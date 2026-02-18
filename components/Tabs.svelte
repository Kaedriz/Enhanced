<script lang="ts">
	import { appStore } from '@utils/state_manager';

	let Enhanced = $state(appStore.getState());
	appStore.subscribe((state) => {
		Enhanced = state;
	});
</script>

<div class="app">
	<div class="essentials">
		<ul>
			{#each Enhanced.essentials as tab}
				<li class="tab">{tab.icon} {tab.label}</li>
			{/each}
		</ul>
	</div>
	<div class="workspaces">
		{#each Enhanced.workspaces as workspace}
			<ul>
				<span class="workspaceName">{workspace.name}</span>
				{#each workspace.tabs as tab}
					<li class="tab">{tab.icon} {tab.label}</li>
				{/each}
				<li><button onclick={test()}>+</button></li>
			</ul>
		{/each}
	</div>
</div>

<style>
	.workspaces {
		display: flex;
		flex-direction: row;

		ul {
			display: flex;
			flex-direction: column;
			gap: 5px;
			margin: 0 5px;
			padding: 0;
			list-style-type: none;
		}
	}

	.workspaceName {
		font-size: 2em;
	}
	.tab {
		padding: 4px 8px;
		border-radius: 8px;
		background-color: #000000c7;
	}
</style>
