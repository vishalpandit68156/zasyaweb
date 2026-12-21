'use client';

import { useEffect } from 'react';
import { captureBrowserFirstTouch } from '@/lib/leadSource';

/**
 * Records where a visitor first arrived (T-28773). Mounted once in
 * `layout.tsx` beside `BookingProvider`; renders nothing. All storage access
 * is guarded inside `captureFirstTouch`, so blocked storage is a no-op.
 */
export default function LeadSourceCapture() {
  useEffect(() => {
    captureBrowserFirstTouch();
  }, []);
  return null;
}
