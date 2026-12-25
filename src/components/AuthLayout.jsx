import { ShieldAlert } from 'lucide-react'
import HealthCard from './HealthCard'
import Logo from './Logo'
import { useLanguage } from '../context/LanguageContext'

// Centered card used by Login and Register.
export default function AuthLayout({ title, subtitle, children, footer }) {
  const { t } = useLanguage()
  return (
    <div className="bg-mint/40 px-4 py-12 sm:py-16">
      <div className="mx-auto max-w-md">
        <div className="mb-6 flex justify-center"><Logo /></div>
        <HealthCard className="p-7 sm:p-8">
          <h1 className="text-2xl font-bold text-ink">{title}</h1>
          <p className="mt-1.5 text-sm text-muted">{subtitle}</p>
          <div className="mt-6">{children}</div>
          <p className="mt-6 text-center text-sm text-muted">{footer}</p>
        </HealthCard>
        <p className="mt-5 flex items-start gap-2 text-xs text-muted">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />{t('auth.securityNote')}
        </p>
      </div>
    </div>
  )
}
