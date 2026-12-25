import { Link } from 'react-router-dom'
import { HeartPulse } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

export default function Logo({ to = '/' }) {
  const { t } = useLanguage()
  return (
    <Link to={to} className="flex items-center gap-2.5">
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-white"><HeartPulse className="h-5 w-5" /></span>
      <span className="text-lg font-bold text-ink">{t('brand.name')}</span>
    </Link>
  )
}
