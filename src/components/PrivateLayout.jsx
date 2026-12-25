import { Outlet } from 'react-router-dom'
import Sidebar, { MobileTabs } from './Sidebar'

// Shell for logged-in pages: sidebar on desktop, pill tabs on small screens.
export default function PrivateLayout() {
  return (
    <div className="mx-auto flex max-w-7xl gap-8 px-4 py-8 sm:px-6 lg:px-8">
      <Sidebar />
      <div className="min-w-0 flex-1">
        <MobileTabs />
        <Outlet />
      </div>
    </div>
  )
}
