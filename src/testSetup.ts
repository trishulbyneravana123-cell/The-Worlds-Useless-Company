import { cleanup } from '@testing-library/react'
import { afterEach, beforeAll } from 'vitest'

function installLocalStorageFallback() {
  try {
    if (window.localStorage) return
  } catch {
    // Fall through to the in-memory implementation if the browser storage getter is blocked.
  }

  const values = new Map<string, string>()
  const storage: Storage = {
    get length() { return values.size },
    clear: () => values.clear(),
    getItem: (key) => values.get(String(key)) ?? null,
    key: (index) => [...values.keys()][index] ?? null,
    removeItem: (key) => { values.delete(String(key)) },
    setItem: (key, value) => { values.set(String(key), String(value)) },
  }
  Object.defineProperty(window, 'localStorage', { configurable: true, value: storage })
}

installLocalStorageFallback()

afterEach(() => {
  cleanup()
  window.localStorage.clear()
})

beforeAll(() => {
  if (!window.matchMedia) {
    window.matchMedia = (query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    })
  }
  if (!window.IntersectionObserver) {
    class TestIntersectionObserver implements IntersectionObserver {
      readonly root = null
      readonly rootMargin = '0px'
      readonly thresholds = [0]
      constructor(private readonly callback: IntersectionObserverCallback) {}
      observe(target: Element) {
        this.callback([{ isIntersecting: true, target } as IntersectionObserverEntry], this)
      }
      unobserve() {}
      disconnect() {}
      takeRecords() { return [] }
    }
    window.IntersectionObserver = TestIntersectionObserver
  }
  if (!HTMLDialogElement.prototype.showModal) {
    HTMLDialogElement.prototype.showModal = function showModal() { this.setAttribute('open', '') }
  }
  if (!HTMLDialogElement.prototype.close) {
    HTMLDialogElement.prototype.close = function close() { this.removeAttribute('open') }
  }
})
