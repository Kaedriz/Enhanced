import { mount } from 'svelte';
// import DemoSettingsPanel from './demo_settings_panel.svelte';
import App from '@/components/App.svelte';

mount(App, {
	target: document.querySelector('#app'),
});
