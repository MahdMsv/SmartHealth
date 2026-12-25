import { Link } from 'react-router-dom'
import Logo from './Logo'
import { useLanguage } from '../context/LanguageContext'

export default function Footer() {
  const { t } = useLanguage()
  const col = 'text-sm text-muted transition-colors hover:text-primary-dark'
  return (
    <footer className="mt-20 border-t border-slate-100 bg-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3 lg:px-8">
        <div>
          <Logo />
          <p className="mt-4 max-w-sm text-sm text-muted">{t('footer.about')}</p>
          <p className="mt-3 text-sm font-medium text-primary-dark">{t('brand.tagline')}</p>
        </div>
        <div>
          <h3 className="mb-4 text-sm font-semibold text-ink">{t('footer.explore')}</h3>
          <ul className="space-y-2.5">
            <li><Link to="/" className={col}>{t('nav.home')}</Link></li>
            <li><Link to="/about" className={col}>{t('nav.about')}</Link></li>
            <li><Link to="/login" className={col}>{t('nav.login')}</Link></li>
            <li><Link to="/register" className={col}>{t('nav.register')}</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="mb-4 text-sm font-semibold text-ink">{t('footer.tools')}</h3>
          <ul className="space-y-2.5">
            <li><Link to="/bmi" className={col}>{t('nav.bmi')}</Link></li>
            <li><Link to="/calories" className={col}>{t('nav.calories')}</Link></li>
            <li><Link to="/nutrition" className={col}>{t('nav.nutrition')}</Link></li>
            <li><Link to="/weight" className={col}>{t('nav.weight')}</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-100 py-5">
        <div className="mx-auto max-w-7xl px-4 text-xs text-muted sm:px-6 lg:px-8">
          <p>{t('footer.disclaimer')}</p>
          <p className="mt-1">© {new Date().getFullYear()} {t('brand.name')}. {t('footer.rights')}</p>
        </div>
      </div>
    </footer>
  )
}
