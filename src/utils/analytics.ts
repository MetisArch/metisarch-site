export type AnalyticsEventName =
  | 'page_view'
  | 'download_click'
  | 'docker_modal_open'
  | 'docker_config_copy'
  | 'license_click'
  | 'preview_tab_change'
  | 'faq_open'
  | 'docs_code_copy'
  | 'language_switch'

export interface AnalyticsParams {
  [key: string]: string | number | boolean | undefined
}

export function trackEvent(event: AnalyticsEventName, params?: AnalyticsParams): void {
  if (typeof window === 'undefined') return
  window.dataLayer = window.dataLayer || []
  window.dataLayer.push({
    event,
    ...params,
  })
}
