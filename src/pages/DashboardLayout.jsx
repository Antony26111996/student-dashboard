import { useState, useCallback } from 'react';
import Sidebar from '../components/layout/Sidebar';
import Topbar from '../components/layout/Topbar';
import ChatFAB from '../components/chatbot/ChatFAB';

export default function DashboardLayout({ children, pageTitle }) {
  // desktopCollapsed: sidebar collapses to icon-only on desktop
  const [desktopCollapsed, setDesktopCollapsed] = useState(false);
  // mobileOpen: sidebar slides in as overlay on mobile/tablet
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleMenuToggle = useCallback(() => {
    if (window.innerWidth <= 768) {
      setMobileOpen(v => !v);
    } else {
      setDesktopCollapsed(v => !v);
    }
  }, []);

  return (
    <div className="app-shell">
      <Sidebar
        desktopCollapsed={desktopCollapsed}
        mobileOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />

      <div className={`main-content ${desktopCollapsed ? 'sidebar-collapsed' : ''}`}>
        <Topbar
          onMenuToggle={handleMenuToggle}
          pageTitle={pageTitle}
          sidebarCollapsed={desktopCollapsed}
        />
        <main className="page-content">
          {children}
        </main>
      </div>

      <ChatFAB />
    </div>
  );
}
