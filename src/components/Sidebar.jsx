import { NavLink } from 'react-router-dom'
import { privateNav } from './navItems'
import { useLanguage } from '../context/LanguageContext'

const linkClass = ({ isActive }) =>
  `flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${isActive ? 'bg-primary text-white shadow-sm' : 'text-ink hover:bg-mint'}`

// Desktop sidebar.
export default function Sidebar() {
  const { t } = useLanguage()
  return (
    <aside className="sticky top-24 hidden h-fit w-64 shrink-0 rounded-2xl border border-slate-100 bg-white p-3 shadow-soft lg:block" aria-label={t('nav.tools')}>
      <nav className="flex flex-col gap-1">
        {privateNav.map(({ to, labelKey, icon: Icon }) => (
          <NavLink key={to} to={to} className={linkClass}>
            <Icon className="h-[18px] w-[18px]" aria-hidden="true" />{t(labelKey)}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}

// Mobile/tablet: horizontally scrollable pill strip.
export function MobileTabs() {
  const { t } = useLanguage()
  return (
    <nav className="mb-6 flex gap-2 overflow-x-auto pb-1 lg:hidden" aria-label={t('nav.tools')}>
      {privateNav.map(({ to, labelKey, icon: Icon }) => (
        <NavLink key={to} to={to} className={({ isActive }) => `flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${isActive ? 'border-primary bg-primary text-white' : 'border-slate-200 bg-white text-ink'}`}>
          <Icon className="h-4 w-4" aria-hidden="true" />{t(labelKey)}
        </NavLink>
      ))}
    </nav>
  )
}
