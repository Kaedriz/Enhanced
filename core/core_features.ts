import LoggerManager from '../utils/logger';

const logger = new LoggerManager('Core_features');

export class CoreFeatures {
	constructor() {
		logger.debug('Core features loaded');
		this.initialize();
	}

	public async initialize(): Promise<void> {
		logger.debug('Core features initialized');
		this.fullscreenKeepScrollState();
	}

	private fullscreenKeepScrollState() {
		logger.debug('fullscreenKeepScrollState Initialized');

		// For now static workspace ID, need to implement lookup for active workspace
		const scrollBox = document.querySelector(
			'zen-workspace[id="bea53e3e-82e3-4f3c-9a2d-582c87716517"] .workspace-arrowscrollbox',
		).scrollbox;
		let scrollPosition = 0;

		scrollBox.addEventListener('scrollend', () => {
			scrollPosition = scrollBox?.scrollTop;
			logger.debug('Scroll position saved:', scrollPosition);
		});

		document.addEventListener('fullscreenchange', () => {
			if (!document.fullscreenElement) {
				logger.debug('Exiting fullscreen');
				scrollBox.scrollTop = scrollPosition;
				logger.debug('Scroll position restored:', scrollPosition);
			}
		});
	}
}
