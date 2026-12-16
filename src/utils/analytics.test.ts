import { afterEach, describe, expect, it, vi } from 'vitest'
import { getProjectDestinationType, observeAnalyticsSections, trackEvent } from './analytics'

class MockIntersectionObserver implements IntersectionObserver {
  static instance: MockIntersectionObserver | undefined

  readonly root = null
  readonly rootMargin = ''
  readonly scrollMargin = ''
  readonly thresholds = [0.5]
  readonly targets: Element[] = []
  private readonly callback: IntersectionObserverCallback

  constructor(callback: IntersectionObserverCallback) {
    this.callback = callback
    MockIntersectionObserver.instance = this
  }

  disconnect = vi.fn()
  observe = vi.fn((target: Element) => this.targets.push(target))
  unobserve = vi.fn()
  takeRecords = vi.fn(() => [])

  intersect(target: Element, intersectionRatio: number) {
    const bounds = target.getBoundingClientRect()
    const entry: IntersectionObserverEntry = {
      boundingClientRect: bounds,
      intersectionRatio,
      intersectionRect: bounds,
      isIntersecting: intersectionRatio > 0,
      rootBounds: null,
      target,
      time: 0,
    }

    this.callback([entry], this)
  }
}

afterEach(() => {
  vi.unstubAllEnvs()
  vi.unstubAllGlobals()
  window.gtag = undefined
  document.body.innerHTML = ''
})

describe('analytics events', () => {
  it('only sends events in production when the GA tag is available', () => {
    const gtag = vi.fn()
    window.gtag = gtag

    vi.stubEnv('PROD', false)
    trackEvent('contact_click', { placement: 'contact_page', method: 'email' })
    expect(gtag).not.toHaveBeenCalled()

    vi.stubEnv('PROD', true)
    trackEvent('contact_click', { placement: 'contact_page', method: 'email' })
    expect(gtag).toHaveBeenCalledOnce()
    expect(gtag).toHaveBeenCalledWith('event', 'contact_click', { placement: 'contact_page', method: 'email' })
  })

  it('records each section once after at least half becomes visible', () => {
    vi.stubEnv('PROD', true)
    vi.stubGlobal('IntersectionObserver', MockIntersectionObserver)
    const gtag = vi.fn()
    window.gtag = gtag
    document.body.innerHTML = '<section data-analytics-section="home_hero"></section>'
    const section = document.querySelector('[data-analytics-section]')
    if (!section) throw new Error('Test section is missing')

    const disconnect = observeAnalyticsSections('/')
    const observer = MockIntersectionObserver.instance
    if (!observer) throw new Error('IntersectionObserver was not created')

    expect(observer.targets).toEqual([section])
    observer.intersect(section, 0.4)
    expect(gtag).not.toHaveBeenCalled()

    observer.intersect(section, 0.5)
    observer.intersect(section, 0.8)

    expect(gtag).toHaveBeenCalledOnce()
    expect(gtag).toHaveBeenCalledWith('event', 'section_view', { section_id: 'home_hero', page_path: '/' })
    expect(observer.unobserve).toHaveBeenCalledOnce()

    disconnect()
    expect(observer.disconnect).toHaveBeenCalledOnce()
  })

  it('classifies project destinations without exposing their URLs', () => {
    expect(getProjectDestinationType('https://fcortesnila.github.io/phone-book/')).toBe('demo')
    expect(getProjectDestinationType('https://github.com/fcortesnila/avian-vet')).toBe('repository')
    expect(getProjectDestinationType('https://github.com/fcortesnila/avian-vet#readme')).toBe('readme')
    expect(getProjectDestinationType('https://github.com/fcortesnila/avian-vet/actions/runs/1')).toBe('ci')
  })
})
