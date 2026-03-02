import { ui, defaultLang } from './ui'

export function getLangFromUrl(url: URL): 'en' | 'es' {
  const [, lang] = url.pathname.split('/')
  if (lang in ui) return lang as 'en' | 'es'
  return defaultLang as 'en' | 'es'
}

export function useTranslations(lang: 'en' | 'es') {
  return function t(key: keyof typeof ui['en']): string {
    return ui[lang][key] ?? ui[defaultLang as 'en'][key] ?? key
  }
}
