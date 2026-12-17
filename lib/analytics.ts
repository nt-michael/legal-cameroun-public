// Google Analytics 4 events (conversions) sent from the browser
import { readConsent } from '@/lib/consent';

declare global {
  interface Window {
    // Defined by the GA4 snippet in CookieConsent, only after the visitor accepts cookies
    gtag?: (...args: unknown[]) => void;
  }
}

type EventParams = Record<string, string | number>;

// Never put personal data (name, e-mail, phone, message) in params: Google Analytics forbids it.
// Without consent, or before GA4 has loaded, nothing is sent.
export function trackEvent(name: string, params?: EventParams): void {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;
  if (readConsent() !== 'granted') return;
  window.gtag('event', name, params);
}
