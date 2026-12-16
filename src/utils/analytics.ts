declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
  }
}

type AnalyticsParameters = Record<string, string>

export function trackEvent(eventName: string, parameters: AnalyticsParameters) {
  if (!import.meta.env.PROD || typeof window.gtag !== 'function') return

  window.gtag('event', eventName, parameters)
}

export function observeAnalyticsSections(pagePath: string) {
  if (!import.meta.env.PROD || typeof IntersectionObserver === 'undefined') return () => {}

  const viewedSections = new Set<Element>()
  const observer = new IntersectionObserver((entries, currentObserver) => {
    for (const entry of entries) {
      if (!entry.isIntersecting || entry.intersectionRatio < 0.5 || viewedSections.has(entry.target)) continue

      const sectionId = entry.target.getAttribute('data-analytics-section')
      if (!sectionId) continue

      viewedSections.add(entry.target)
      trackEvent('section_view', { section_id: sectionId, page_path: pagePath })
      currentObserver.unobserve(entry.target)
    }
  }, { threshold: 0.5 })

  document.querySelectorAll('[data-analytics-section]').forEach((section) => observer.observe(section))
  return () => observer.disconnect()
}

export function getProjectDestinationType(href: string) {
  const destination = new URL(href)

  if (destination.hostname.endsWith('github.io')) return 'demo'
  if (destination.hostname !== 'github.com') return 'external'
  if (destination.pathname.includes('/actions/')) return 'ci'
  if (destination.hash === '#readme') return 'readme'
  return 'repository'
}
