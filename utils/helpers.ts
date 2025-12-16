/**
 * cos
 * @param {Function} func - Function to run when debounced.
 * @param {number} [timeout=1000] - Time to wait between each runs of function
 * @returns
*/
export function debounce(func: Function, timeout: number = 1000) {
	let timer: Timer;
	return (...args: any[]) => {
		clearTimeout(timer);
		timer = setTimeout(() => {
			func.apply(this, args);
		}, timeout);
	};
}

/**
 * Waits for a specific attribute of an HTML element to change.
 * @param {HTMLElement} element - The HTML element to observe.
 * @param {string} attributeName - The name of the attribute to watch for changes.
 * @param {number} [timeout=0] - The time in milliseconds to wait before rejecting the promise.
 * @returns {Promise<HTMLElement>} A promise that resolves with the element when the attribute changes.
 */
export function waitForAttributeChange(element: HTMLElement, attributeName: string, timeout = 0) {
	return new Promise((resolve, reject) => {
		const callback = (mutationList: MutationRecord[], observer: MutationObserver) => {
			for (const mutation of mutationList) {
				if (mutation.type === 'attributes') {
					console.log(`The ${mutation.attributeName} attribute was modified.`);
					observer.disconnect();
					resolve(element);
				}
			}
		};

		const observer = new MutationObserver(callback);
		observer.observe(element, { attributes: true, attributeFilter: [attributeName] });

		if (timeout > 0) {
			const timeoutId = setTimeout(() => {
				observer.disconnect();
				reject(new Error(`Attribute not found: ${attributeName}`));
			}, timeout);
		}
	});
}

/**
 * Wait for an element to be added to the DOM or shadow DOM.
 * @param {ShadowRoot | Document} root - The root to observe.
 * @param {string} selector - The selector of the element to wait for.
 * @param {number} [timeout] - The time in milliseconds to wait before rejecting the promise.
 * @return {Promise<HTMLElement | Node>} - A promise that resolves with the element when it is added to the DOM or shadow DOM.
 */
export function waitForElement(root: HTMLElement | ShadowRoot | Document, selector: string, timeout = 0) {
	let timeoutId;
	return new Promise((resolve, reject) => {
		let element = root.querySelector(selector);
		if (element) {
			resolve(element);
			return;
		}
		const observer = new MutationObserver((mutations) => {
			mutations.forEach((mutation) => {
				if (mutation.type !== 'childList') {
					return;
				}
				mutation.addedNodes.forEach((node) => {
					if (node.nodeType !== Node.ELEMENT_NODE) {
						return;
					}
					if (node.matches(selector)) {
						observer.disconnect();
						clearTimeout(timeoutId);
						resolve(node);
						return;
					}
					const shadowElement = node?.shadowRoot?.querySelector(selector);

					if (shadowElement) {
						observer.disconnect();
						clearTimeout(timeoutId);
						resolve(shadowElement);
						return;
					}
					if (node.shadowRoot) {
						observer.observe(node.shadowRoot, {
							childList: true,
							subtree: true,
						});
					}
					element = root.querySelector(selector);
					if (element) {
						observer.disconnect();
						clearTimeout(timeoutId);
						resolve(element);
					}
				});
			});
		});

		observer.observe(root, { childList: true, subtree: true });

		if (timeout > 0) {
			timeoutId = setTimeout(() => {
				observer.disconnect();
				reject(new Error(`Element not found: ${selector}`));
			}, timeout);
		} else {
		}
	});
}
