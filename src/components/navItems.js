import { LayoutDashboard, Scale, Flame, Apple, TrendingUp, UserRound } from 'lucide-react'

// Private (logged-in) navigation, shared by Navbar and Sidebar.
export const privateNav = [
  { to: '/dashboard', labelKey: 'nav.dashboard', icon: LayoutDashboard },
  { to: '/bmi', labelKey: 'nav.bmi', icon: Scale },
  { to: '/calories', labelKey: 'nav.calories', icon: Flame },
  { to: '/nutrition', labelKey: 'nav.nutrition', icon: Apple },
  { to: '/weight', labelKey: 'nav.weight', icon: TrendingUp },
  { to: '/profile', labelKey: 'nav.profile', icon: UserRound },
]
