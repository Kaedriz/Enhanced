

class Module {
	public name: string;
	public version: string;
	public enabled: boolean;
	public data: string;

	constructor(name: string, version: string, enabled: boolean, data: string) {
		this.name = name;
		this.version = version;
		this.enabled = enabled;
		this.data = data;
	}

	public async init() {
		console.log(`Initializing module: ${this.name} v${this.version}`);
	}

	public async enable() {
		this.enabled = true;
		console.log(`Module ${this.name} enabled.`);
	}

	public async disable() {
		this.enabled = false;
		console.log(`Module ${this.name} disabled.`);
	}

}

class ModuleLoader {
	constructor() {

	}


}
