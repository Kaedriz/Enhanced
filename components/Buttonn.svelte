<script>
	let { count = 0 } = $props();
</script>

<div>
	<button onclick={() => (count += 1)}>test</button>
	clicks (child): {count}
</div>
