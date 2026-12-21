'use client';

import Script from 'next/script';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { track } from '@/lib/analytics';
import { handleWidgetMessage, widgetEnabled, widgetOrigin, widgetSrc } from '@/lib/dialoncloudWidget';

/**
 * Mount point for the DialOnCloud website chat widget (T-28779).
 *
 * Mounted once in `layout.tsx` beside `BookingProvider`. Renders NOTHING unless
 * `NEXT_PUBLIC_DIALONCLOUD_WIDGET_SRC` is a valid https URL, and nothing on the
 * `/for/*` wedge pages (a cold-email landing page is a funnel with one road in
 * and one road out; a chat bubble is a second road). The event contract and the
 * switch are documented in `src/lib/dialoncloudWidget.ts`.
 *
 * The env read must stay a literal `process.env.NEXT_PUBLIC_…` so Next inlines it.
 */
const SRC = process.env.NEXT_PUBLIC_DIALONCLOUD_WIDGET_SRC;

export default function DialoncloudWidget() {
  const pathname = usePathname();
  const on = widgetEnabled(SRC, pathname);

  useEffect(() => {
    if (!on) return;
    const origin = widgetOrigin(SRC)!;
    const listener = (e: MessageEvent) => {
      handleWidgetMessage(e, origin, track, window.location.origin);
    };
    window.addEventListener('message', listener);
    return () => window.removeEventListener('message', listener);
  }, [on]);

  if (!on) return null;
  return <Script id="dialoncloud-widget" src={widgetSrc(SRC)!} strategy="lazyOnload" />;
}
