;(function (global) {
	const DEFAULT_TARGET_URL = 'https://ham.dangibbs.uk/'
	const DEFAULT_SPLASH_DELAY_MS = 1400
	const DEFAULT_REDIRECT_DELAY_MS = 600

	function initApp(options = {}) {
		const targetUrl = options.targetUrl || DEFAULT_TARGET_URL
		const splashDelayMs = options.splashDelayMs ?? DEFAULT_SPLASH_DELAY_MS
		const redirectDelayMs = options.redirectDelayMs ?? DEFAULT_REDIRECT_DELAY_MS
		const documentRef = options.document || global.document
		const windowRef = options.window || global.window

		if (!documentRef || !windowRef || typeof windowRef.setTimeout !== 'function') {
			return
		}

		const loadingEl = documentRef.getElementById('loading')
		const fallbackEl = documentRef.getElementById('fallback')

		if (!loadingEl || !fallbackEl || !windowRef.location) {
			return
		}

		function navigateToTarget() {
			loadingEl.hidden = true
			fallbackEl.hidden = false

			windowRef.setTimeout(function () {
				windowRef.location.replace(targetUrl)
			}, redirectDelayMs)
		}

		windowRef.setTimeout(navigateToTarget, splashDelayMs)
	}

	if (typeof module !== 'undefined' && module.exports) {
		module.exports = {
			initApp,
		}
	}

	if (typeof window !== 'undefined' && typeof document !== 'undefined') {
		initApp()
	}
})(typeof globalThis !== 'undefined' ? globalThis : this)
