export default class LoggerManager {
	private moduleName: string;
	private static projectName: string = 'Enhanced';

	constructor(moduleName: string = 'Unknown') {
		this.moduleName = moduleName;
	}

	public log(...args: any[]) {
		console.log(...this.getPrefix(), ...args);
	}

	public info(...args: any[]) {
		console.info(...this.getPrefix(), ...args);
	}

	public warn(...args: any[]) {
		console.warn(...this.getPrefix(), ...args);
	}

	public error(...args: any[]) {
		console.error(...this.getPrefix(), ...args);
	}

	public debug(...args: any[]) {
		console.debug(...this.getPrefix(), ...args);
	}

	private getPrefix(): string[] {
		return [
			`%c[${LoggerManager.projectName}] %c[${this.moduleName}]`,
			'background-color: #8658d6; color: white; border-radius: 3px; padding: 2px',
			'background-color: #4658d6; color: white; border-radius: 3px; padding: 2px'
		];
	}
}
