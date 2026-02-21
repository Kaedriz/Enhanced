import { Enhanced } from '@utils/_types';

type Listener<T> = (state: T) => void;

export class SharedState<T> {
	private state: T;
	private listeners: Listener<T>[] = [];

	constructor(initialState: T) {
		this.state = initialState;
	}

	// Get current snapshot
	getState(): T {
		return this.state;
	}

	// Update state and notify listeners
	setState(updater: Partial<T> | ((state: T) => Partial<T>)): void {
		const partialState = typeof updater === 'function' ? (updater as (state: T) => Partial<T>)(this.state) : updater;
		this.state = { ...this.state, ...partialState };
		this.notify();
	}

	setWorkspaceState(uuid: string, updater: Partial<T> | ((state: T) => Partial<T>)): void {
		const partialState = typeof updater === 'function' ? (updater as (state: T) => Partial<T>)(this.state) : updater;

		const updatedWorkspaces = (this.state.workspaces as any[]).map((workspace) => {
			if (workspace.uuid === uuid) {
				return { ...workspace, ...partialState };
			}
			return workspace;
		});

		this.state = { ...this.state, workspaces: updatedWorkspaces };
		this.notify();
	}

	// Subscribe to changes
	subscribe(listener: Listener<T>): () => void {
		this.listeners.push(listener);
		// Return an unsubscribe function for cleanup
		return () => {
			this.listeners = this.listeners.filter((l) => l !== listener);
		};
	}

	private notify(): void {
		this.listeners.forEach((listener) => listener(this.state));
	}
}

// Export a Singleton instance
export const appStore = new SharedState<Enhanced>({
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
	workspaces: [],
	essentials: [],
	modules: [
		// Initialized modules for test, they should be loaded dynamically
		{
			name: 'test_module1',
			version: '0.1.0',
			enabled: false,
			data: 'module1',
		},
		{
			name: 'test_module2',
			version: '0.1.0',
			enabled: false,
			data: 'module2',
		},
	],
});
