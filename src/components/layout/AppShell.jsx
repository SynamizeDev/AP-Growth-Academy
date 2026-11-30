import { useEffect, useState } from 'react'
import AppHeader from './AppHeader.jsx'
import Sidebar from './Sidebar.jsx'

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth <= 900 : false
  )
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 56.25rem)')
    const handler = (e) => setIsMobile(e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])
  return isMobile
}

export default function AppShell({ navigation, children }) {
  const isMobile = useIsMobile()
  const [menuOpen, setMenuOpen] = useState(false)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)

  useEffect(() => {
    document.body.classList.toggle('nav-open', menuOpen)
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => {
      document.body.classList.remove('nav-open')
      window.removeEventListener('keydown', closeOnEscape)
    }
  }, [menuOpen])

  const handleToggle = () => {
    if (isMobile) {
      setMenuOpen((prev) => !prev)
    } else {
      setSidebarCollapsed((prev) => !prev)
    }
  }

  return (
    <div
      className={`app-shell${sidebarCollapsed && !isMobile ? ' sidebar-collapsed' : ''}`}
      id="top"
    >
      <AppHeader onToggleSidebar={handleToggle} />
      <Sidebar
        groups={navigation}
        open={menuOpen}
        collapsed={sidebarCollapsed && !isMobile}
        onClose={() => setMenuOpen(false)}
      />
      <main className="app-main">{children}</main>
    </div>
  )
}
