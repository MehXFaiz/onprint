import { useState } from 'react';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  Activity,
  FolderKanban,
  LayoutDashboard,
  Lock,
  LogOut,
  Menu,
  Settings,
  ShieldAlert,
  ShieldCheck,
  UserCircle2,
  X,
} from 'lucide-react';

const NAV_ITEMS = [
  { to: '/', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/projects', label: 'Projects', icon: FolderKanban },
  { to: '/activity-logs', label: 'Activity Logs', icon: Activity },
  { to: '/security-center', label: 'Security Center', icon: ShieldAlert },
  { to: '/settings', label: 'Settings', icon: Settings },
];

const PAGE_TITLES = [
  { match: /^\/$/, title: 'Overview', subtitle: 'System posture & portfolio readiness' },
  { match: /^\/projects\/[^/]+/, title: 'Project Details', subtitle: 'Infrastructure & availability controls' },
  { match: /^\/projects/, title: 'Projects', subtitle: 'Managed client websites & endpoints' },
  { match: /^\/activity-logs/, title: 'Activity Logs', subtitle: 'Owner audit trail & action history' },
  { match: /^\/security-center/, title: 'Security Center', subtitle: 'Authentication & access posture' },
  { match: /^\/settings/, title: 'Settings', subtitle: 'Console preferences & placeholders' },
];

function getPageMeta(pathname) {
  return (
    PAGE_TITLES.find((entry) => entry.match.test(pathname)) || {
      title: 'Command Center',
      subtitle: 'Private owner administration',
    }
  );
}

export function DashboardLayout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const pageMeta = getPageMeta(location.pathname);

  const handleLogoutPlaceholder = () => {
    navigate('/login');
  };

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between">
      <div>
        {/* Brand Header */}
        <div className="flex items-center justify-between border-b border-white/[0.06] px-5 py-5">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-indigo-500/30 bg-indigo-500/10 text-indigo-400 shadow-inner shadow-indigo-500/10">
              <ShieldCheck className="h-4.5 w-4.5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold tracking-wide text-zinc-100">
                Owner Command
              </p>
              <p className="truncate font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                Phase 1 · UI Shell
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close navigation menu"
            className="rounded-lg p-1.5 text-zinc-400 hover:bg-white/[0.06] hover:text-zinc-200 lg:hidden"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Navigation */}
        <nav aria-label="Main navigation" className="space-y-1 px-3 py-5">
          <p className="mb-2.5 px-3 font-mono text-[10px] font-medium uppercase tracking-widest text-zinc-500">
            Console
          </p>
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `group flex items-center gap-3 rounded-lg px-3 py-2.5 text-xs font-medium transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 ${
                    isActive
                      ? 'border border-white/[0.08] bg-white/[0.06] text-zinc-100 shadow-sm'
                      : 'border border-transparent text-zinc-400 hover:bg-white/[0.03] hover:text-zinc-200'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <Icon
                      className={`h-4 w-4 shrink-0 transition-colors ${
                        isActive
                          ? 'text-indigo-400'
                          : 'text-zinc-500 group-hover:text-zinc-300'
                      }`}
                      aria-hidden="true"
                    />
                    <span>{item.label}</span>
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* Sidebar Footer */}
      <div className="border-t border-white/[0.06] p-4">
        <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-3">
          <div className="flex items-center gap-2 text-[11px] font-medium text-zinc-300">
            <Lock className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
            <span>Single-Owner Vault</span>
          </div>
          <p className="mt-1 text-[11px] leading-relaxed text-zinc-500">
            Google OAuth &amp; Node.js API integration scheduled for a later phase.
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-[#08090c] text-zinc-100">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 border-r border-white/[0.06] bg-[#0b0c10] lg:block">
        <div className="sticky top-0 h-screen overflow-y-auto">
          {sidebarContent}
        </div>
      </aside>

      {/* Mobile Sidebar Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-64 border-r border-white/[0.08] bg-[#0b0c10]">
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Header */}
        <header className="sticky top-0 z-30 border-b border-white/[0.06] bg-[#08090c]/85 backdrop-blur-md">
          <div className="flex h-16 items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
            <div className="flex min-w-0 items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open navigation menu"
                className="rounded-lg border border-white/[0.08] bg-white/[0.03] p-2 text-zinc-400 transition hover:bg-white/[0.06] hover:text-zinc-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 lg:hidden"
              >
                <Menu className="h-4 w-4" aria-hidden="true" />
              </button>

              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="hidden text-xs font-medium text-zinc-500 sm:inline">
                    Private Owner Command Center
                  </span>
                  <span className="hidden text-zinc-700 sm:inline" aria-hidden="true">
                    /
                  </span>
                  <h1 className="truncate text-sm font-semibold text-zinc-100">
                    {pageMeta.title}
                  </h1>
                </div>
                <p className="hidden truncate text-[11px] text-zinc-500 sm:block">
                  {pageMeta.subtitle}
                </p>
              </div>
            </div>

            {/* Right Header: Account & Logout Placeholders */}
            <div className="flex items-center gap-2.5">
              <div className="hidden items-center gap-2.5 rounded-lg border border-white/[0.07] bg-white/[0.02] px-3 py-1.5 sm:flex">
                <UserCircle2 className="h-4 w-4 text-zinc-400" aria-hidden="true" />
                <div className="text-left">
                  <p className="text-[11px] font-medium leading-none text-zinc-200">
                    Owner Account
                  </p>
                  <p className="mt-0.5 font-mono text-[10px] leading-none text-zinc-500">
                    Not connected
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleLogoutPlaceholder}
                title="Logout UI placeholder — returns to login screen"
                aria-label="Logout placeholder"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-2 text-xs font-medium text-zinc-300 transition hover:border-white/[0.15] hover:bg-white/[0.06] hover:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
              >
                <LogOut className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
