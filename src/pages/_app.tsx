import React, { useEffect } from 'react'
import { useRouter } from 'next/router'
import { ThemeProvider } from 'styled-components'
import { theme } from '@/styles/themes'
import { GlobalStyles } from '@/styles/global'
import { AppProps } from 'next/app'
import i18n from '@/i18n'
import { AppLanguage, I18N_CONFIG } from '@/i18n/constants'
import { trackEvent } from '@/utils/analytics'

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[]
  }
}

function MyApp({ Component, pageProps }: AppProps) {
  const router = useRouter()

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(I18N_CONFIG.STORAGE_KEY)
      if (saved === AppLanguage.EnUS || saved === AppLanguage.PtBR) {
        void i18n.changeLanguage(saved)
        document.documentElement.lang = saved
      }
    } catch {
      // ignore storage errors
    }

    const handleLanguageChanged = (lng: string) => {
      document.documentElement.lang = lng
    }

    i18n.on('languageChanged', handleLanguageChanged)
    return () => {
      i18n.off('languageChanged', handleLanguageChanged)
    }
  }, [])

  useEffect(() => {
    const handleRouteChange = (url: string) => {
      trackEvent('page_view', {
        page_path: url,
        page_location: window.location.href,
      })
    }

    router.events.on('routeChangeComplete', handleRouteChange)
    return () => {
      router.events.off('routeChangeComplete', handleRouteChange)
    }
  }, [router.events])

  return (
    <ThemeProvider theme={theme}>
      <GlobalStyles />
      <Component {...pageProps} />
    </ThemeProvider>
  )
}

export default MyApp
