export interface Enhanced {
	window: {
		width: number;
		height: number;
	};
	content: {
		width: number;
		height: number;
		top: number;
		left: number;
	};
	workspaces: {
		name: string;
		uuid: string;
		icon: string;
		tabs: {
			label: string;
			url: string;
			pinned: boolean;
		}[];
	}[];
	essentials?: { name: string; url: string }[];
	modules: {
		name: string;
		version: string;
		enabled: boolean;
		data: string;
	}[];
}
