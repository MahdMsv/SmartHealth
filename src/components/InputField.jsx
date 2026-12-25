import { useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

// Text/number/password input or <select> (as="select") with label, hint and error.
export default function InputField({ label, name, error, hint, icon: Icon, as = 'input', children, className = '', type = 'text', ...props }) {
  const { t } = useLanguage()
  const [show, setShow] = useState(false)
  const isPassword = type === 'password'
  const id = props.id || name
  const base = `w-full rounded-xl border bg-white py-3 text-sm text-ink placeholder:text-slate-400 transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 ${Icon ? 'ps-11' : 'ps-4'} ${isPassword ? 'pe-11' : 'pe-4'} ${error ? 'border-red-400' : 'border-slate-200'}`

  return (
    <div className={className}>
      {label && <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-ink">{label}</label>}
      <div className="relative">
        {Icon && <Icon className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden="true" />}
        {as === 'select' ? (
          <select id={id} name={name} className={base} aria-invalid={!!error} {...props}>{children}</select>
        ) : (
          <input id={id} name={name} type={isPassword && show ? 'text' : type} className={base} aria-invalid={!!error} aria-describedby={error ? `${id}-error` : undefined} {...props} />
        )}
        {isPassword && (
          <button type="button" onClick={() => setShow((s) => !s)} className="absolute end-3 top-1/2 -translate-y-1/2 text-muted hover:text-ink" aria-label={show ? t('common.hidePassword') : t('common.showPassword')}>
            {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        )}
      </div>
      {error ? <p id={`${id}-error`} className="mt-1.5 text-xs text-red-600">{t(error)}</p> : hint ? <p className="mt-1.5 text-xs text-muted">{hint}</p> : null}
    </div>
  )
}
