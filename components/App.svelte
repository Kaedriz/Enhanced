<script lang="ts">
	import { appStore } from '@utils/state_manager';

	let Enhanced = $state(appStore.getState());
	appStore.subscribe((state) => {
		Enhanced = state;
	});

	let activeTab = $state(1);
	let activeSubTab = $state(1);
</script>

<div class="app">
	<nav class="navBar">
		<div class="brandName"><span>Enhanced</span></div>
		<div class="navBar_inner">
			<div class="tabsList">
				<button class="button" class:active={activeTab == 1} onclick={(activeTab = 1)}>Options</button>
				<button class="button" class:active={activeTab == 2} onclick={(activeTab = 2)}>Modules</button>
			</div>
			<button class="button">X</button>
		</div>
	</nav>
	<main>
		{#if activeTab == 1}
			<aside>
				<button class="button">Options Group 1</button>
				<button class="button">Options Group 2</button>
			</aside>
			<div class="content">test</div>
		{:else if activeTab == 2}
			<aside>
				{#each Enhanced.modules as module, index}
					<button class="button" class:active={activeSubTab == index + 1} onclick={(activeSubTab = index + 1)}
						>{module.name}</button
					>
				{/each}
			</aside>
			<div class="content">
				{#each Enhanced.modules as module, index}
					{#if index + 1 == activeSubTab}
						{module.data}
					{/if}
				{/each}
			</div>
		{/if}
	</main>
</div>

<style lang="scss" scoped>
	.button {
		color: inherit;
		width: 150px;
		height: 36px;
		border-radius: 6px;
		background-color: transparent;
		border: 0px solid transparent;
		transition: background-color 200ms;

		&:hover {
			background-color: hsl(171, 10%, 14%);
			cursor: pointer;
		}

		&.active {
			background-color: hsl(171, 12%, 22%);
		}
	}

	.app {
		z-index: 1000;
		position: absolute;
		overflow: auto;
		display: flex;
		flex-direction: column;

		width: 80%;
		height: 80%;

		color: hsl(0, 0%, 90%);
		background-color: hsl(0, 0%, 10%);
	}

	.navBar {
		display: flex;
		flex-direction: row;
		height: 56px;
	}

	.navBar_inner {
		flex-grow: 1;
		display: flex;
		flex-direction: row;
		justify-content: space-between;
		align-items: center;
		margin-right: 10px;

		> button {
			width: 36px;
			height: 36px;
		}
	}

	.tabsList {
		display: flex;
		flex-direction: row;
		align-items: center;
		gap: 10px;
	}

	.brandName {
		display: flex;
		align-items: center;
		justify-content: center;
		width: 270px;
		height: 100%;
		margin-left: 10px;
		user-select: none;
		/* background-color: red; */

		span {
			font-size: 1.6em;
			background: linear-gradient(90deg, #97725f 0%, #618e55 25%, #55858e 50%, #6f558e 75%, #8e5555 100%);
			color: transparent;
			background-clip: text;
			text-fill-color: transparent;
		}
	}

	main {
		flex-grow: 1;
		display: flex;
		flex-direction: row;
		gap: 10px;
		margin: 10px;

		aside {
			display: flex;
			flex-direction: column;
			width: 250px;
			gap: 10px;
			padding: 10px;

			border-radius: 6px;
			background-color: hsl(0, 0%, 12%);

			> button.button {
				width: 100%;
				height: 36px;
			}
		}

		.content {
			flex-grow: 1;
		}
	}
</style>
