import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { JSDOM } from 'jsdom'
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)
const { initApp } = require('../src/app.js')

describe('initApp', function () {
	beforeEach(function () {
		vi.useFakeTimers()
	})

	afterEach(function () {
		vi.useRealTimers()
	})

	it('shows fallback then redirects after delays', function () {
		const dom = new JSDOM('<div id="loading"></div><div id="fallback" hidden></div>')
		const replaceSpy = vi.fn()

		const fakeWindow = {
			setTimeout,
			location: {
				replace: replaceSpy,
			},
		}

		initApp({
			document: dom.window.document,
			window: fakeWindow,
			splashDelayMs: 1400,
			redirectDelayMs: 600,
			targetUrl: 'https://ham.dangibbs.uk/',
		})

		vi.advanceTimersByTime(1400)

		expect(dom.window.document.getElementById('loading').hidden).toBe(true)
		expect(dom.window.document.getElementById('fallback').hidden).toBe(false)
		expect(replaceSpy).not.toHaveBeenCalled()

		vi.advanceTimersByTime(600)

		expect(replaceSpy).toHaveBeenCalledWith('https://ham.dangibbs.uk/')
	})

	it('does nothing safely when required elements are missing', function () {
		const dom = new JSDOM('<div></div>')
		const replaceSpy = vi.fn()

		initApp({
			document: dom.window.document,
			window: {
				setTimeout,
				location: {
					replace: replaceSpy,
				},
			},
		})

		vi.runAllTimers()
		expect(replaceSpy).not.toHaveBeenCalled()
	})
})
