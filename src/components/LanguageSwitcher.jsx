import { Globe } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

// Segmented EN | فا switch. Selected language is saved by LanguageContext.
export default function LanguageSwitcher() {
  const { lang, setLang, t } = useLanguage()
  const options = [{ code: 'en', label: 'EN' }, { code: 'fa', label: 'فا' }]
  return (
    <div className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white p-1" role="group" aria-label={t('nav.language')}>
      <Globe className="mx-1.5 h-4 w-4 text-muted" aria-hidden="true" />
      {options.map((o) => (
        <button key={o.code} type="button" onClick={() => setLang(o.code)} aria-pressed={lang === o.code}
          className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${lang === o.code ? 'bg-primary text-white' : 'text-muted hover:text-ink'}`}>
          {o.label}
        </button>
      ))}
    </div>
  )
}
