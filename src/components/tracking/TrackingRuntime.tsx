'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import type { ConsentState } from '@/types/privacy';
import type { TrackingCategory, TrackingConfig } from '@/types/tracking';
import { getStoredConsent } from '@/lib/privacy/consent-store';
import { applyConsentMode, installVendorStubs } from '@/lib/tracking/events';
import { TrackingInjector, type BlockedScript } from '@/lib/tracking/inject';
import { TrackingDebugPanel } from './TrackingDebugPanel';

function isAdminPath(pathname: string): boolean {
  return pathname.startsWith('/admin');
}

export function TrackingRuntime({ config }: { config: TrackingConfig }) {
  const pathname = usePathname();
  const injectorRef = useRef<TrackingInjector | null>(null);
  if (!injectorRef.current) injectorRef.current = new TrackingInjector();

  const [consent, setConsent] = useState<ConsentState>(() => getStoredConsent());
  const [debug, setDebug] = useState(false);
  const [injectedIds, setInjectedIds] = useState<string[]>([]);
  const [blocked, setBlocked] = useState<BlockedScript[]>([]);

  // Install dataLayer/gtag and the public API before any tag is injected.
  useEffect(() => {
    if (isAdminPath(pathname)) return;
    installVendorStubs(config);
    applyConsentMode(consent);
    // Only re-run when the configuration itself changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [config]);

  // React to consent changes from the banner, the preferences modal and other tabs.
  useEffect(() => {
    const onChange = (event: Event) => {
      const detail = (event as CustomEvent<ConsentState>).detail;
      setConsent(detail ?? getStoredConsent());
    };
    window.addEventListener('gudpreiss:consent-changed', onChange);
    window.addEventListener('storage', onChange);
    return () => {
      window.removeEventListener('gudpreiss:consent-changed', onChange);
      window.removeEventListener('storage', onChange);
    };
  }, []);

  useEffect(() => {
    setDebug(new URLSearchParams(window.location.search).has('tracking_debug'));
  }, [pathname]);

  useEffect(() => {
    if (isAdminPath(pathname)) return;
    const injector = injectorRef.current;
    if (!injector) return;

    const result = injector.sync(config, { pathname, consent, now: new Date() });
    setInjectedIds(result.injectedIds);
    setBlocked(result.blocked);
    applyConsentMode(consent);

    // A tag cannot be unloaded: if a previously granted category is revoked
    // after tags were injected, reload once so they are never re-injected.
    const revoked = Array.from(injector.getLoadedCategories()).some(
      (category: TrackingCategory) => category !== 'necessary' && !consent[category]
    );
    try {
      if (revoked) {
        if (!window.sessionStorage.getItem('tracking:reload-guard')) {
          window.sessionStorage.setItem('tracking:reload-guard', '1');
          window.location.reload();
        }
      } else {
        window.sessionStorage.removeItem('tracking:reload-guard');
      }
    } catch {
      // sessionStorage unavailable: skip the reload guard.
    }
  }, [pathname, consent, config]);

  if (isAdminPath(pathname)) return null;

  return debug ? (
    <TrackingDebugPanel
      config={config}
      consent={consent}
      injectedIds={injectedIds}
      blocked={blocked}
      pathname={pathname}
    />
  ) : null;
}
