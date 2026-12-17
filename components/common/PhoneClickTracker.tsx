'use client';

import { useEffect } from 'react';
import { trackEvent } from '@/lib/analytics';

// Sends phone_call_click for every click on a tel: link of the site (header, footer, pages),
// so no button has to be wired one by one.
export default function PhoneClickTracker() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;
      const link = event.target.closest('a[href^="tel:"]');
      if (!link) return;
      const number = (link.getAttribute('href') ?? '').slice('tel:'.length);
      // A USSD code such as the Orange Money payment (#150*…) is a payment, not a call
      if (/^(%23|#|\*)/.test(number)) return;
      trackEvent('phone_call_click');
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  return null;
}
