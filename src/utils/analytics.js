/**
 * analytics.js — GA4 event tracking helpers
 * Replace G-XXXXXXXXXX in index.html with your real Measurement ID.
 *
 * Events tracked:
 *  - page_view        when the route changes (tracked by PageTracker in App.jsx)
 *  - cta_click        when any CTA / WhatsApp button is clicked
 *  - section_view     when a section enters the viewport (via IntersectionObserver)
 *  - nav_click        navbar link clicks
 */

const IS_BROWSER = typeof window !== 'undefined';

/** Fire a GA4 event safely. Falls back silently if gtag is unavailable. */
export function trackEvent(eventName, params = {}) {
  if (!IS_BROWSER || typeof window.gtag !== 'function') return;
  window.gtag('event', eventName, params);
}

/** Track a CTA / WhatsApp button click */
export function trackCTAClick(label, destination = 'whatsapp') {
  trackEvent('cta_click', {
    button_label: label,
    destination,
    page_location: window.location.pathname,
  });
}

/** Track a nav link click */
export function trackNavClick(label) {
  trackEvent('nav_click', { link_label: label });
}

/**
 * Observe a DOM element and fire a `section_view` event the first time
 * it enters the viewport. Pass the ref.current.
 *
 * Usage:
 *   useEffect(() => observeSection(ref.current, 'hero'), []);
 */
export function observeSection(el, sectionName) {
  if (!el || !IS_BROWSER || !('IntersectionObserver' in window)) return;

  let fired = false;
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting && !fired) {
        fired = true;
        trackEvent('section_view', { section_name: sectionName });
        observer.disconnect();
      }
    },
    { threshold: 0.3 }
  );

  observer.observe(el);
  return () => observer.disconnect();
}
