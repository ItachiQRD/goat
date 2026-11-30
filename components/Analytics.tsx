'use client'

import Script from 'next/script'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { getCookieConsent } from '@/components/CookieBanner'

const GA_ID = process.env.NEXT_PUBLIC_GA_ID
const CONSENT_EVENT = 'cookie-consent-changed'
const STORAGE_KEY = 'cookie_consent_v1'

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
    dataLayer?: unknown[][]
  }
}

/**
 * Google Analytics 4, chargé UNIQUEMENT après consentement explicite
 * des cookies de mesure d'audience (RGPD).
 * Les pages vues sont envoyées manuellement pour suivre la navigation
 * côté client du App Router.
 */
export default function Analytics() {
  const pathname = usePathname()
  const [enabled, setEnabled] = useState(false)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    const sync = (analytics?: boolean) => {
      const value = analytics ?? getCookieConsent()?.analytics ?? false
      setEnabled(Boolean(value))
    }

    const onConsent = (event: Event) => {
      const detail = (event as CustomEvent<{ analytics?: boolean }>).detail
      sync(detail?.analytics)
    }
    const onStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY) sync()
    }

    sync()
    window.addEventListener(CONSENT_EVENT, onConsent)
    window.addEventListener('storage', onStorage)
    return () => {
      window.removeEventListener(CONSENT_EVENT, onConsent)
      window.removeEventListener('storage', onStorage)
    }
  }, [])

  useEffect(() => {
    if (!enabled || !loaded || !GA_ID || !pathname) return
    window.gtag?.('event', 'page_view', {
      page_path: pathname,
      page_location: window.location.href,
    })
  }, [enabled, loaded, pathname])

  if (!GA_ID || !enabled) return null

  const gaId = JSON.stringify(GA_ID)

  return (
    <Script
      id="ga4-analytics"
      strategy="afterInteractive"
      onLoad={() => setLoaded(true)}
      dangerouslySetInnerHTML={{
        __html: `
          window.dataLayer = window.dataLayer || [];
          function gtag(){ window.dataLayer.push(arguments); }
          window.gtag = gtag;
          gtag('js', new Date());
          gtag('config', ${gaId}, { send_page_view: false, anonymize_ip: true });
          var gaScript = document.createElement('script');
          gaScript.async = true;
          gaScript.src = 'https://www.googletagmanager.com/gtag/js?id=' + ${gaId};
          document.head.appendChild(gaScript);
        `,
      }}
    />
  )
}
