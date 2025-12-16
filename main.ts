import { mount } from 'svelte';
import App from './components/App.svelte';

// This function will be called by your loader script
export function init(targetElement) {
	mount(App, {
		target: targetElement,
		props: {
			someProp: 'Hello from Svelte!',
		},
	});
}
