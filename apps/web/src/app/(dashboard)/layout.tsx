'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState } from 'react';
import { clsx } from 'clsx';

const NAV = [
  {
    href: '/dashboard',
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
      </svg>
    ),
    label: 'Dashboard', labelNe: 'ड्यासबोर्ड',
  },
  {
    href: '/pickup',
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v6m3-3H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    label: 'Request Pickup', labelNe: 'पिकअप अनुरोध',
  },
  {
    href: '/pickups',
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99" />
      </svg>
    ),
    label: 'My Pickups', labelNe: 'मेरो पिकअप',
  },
  {
    href: '/rewards',
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.562.562 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
      </svg>
    ),
    label: 'Rewards', labelNe: 'पुरस्कार',
  },
  {
    href: '/marketplace',
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 21v-7.5a.75.75 0 01.75-.75h3a.75.75 0 01.75.75V21m-4.5 0H2.36m11.14 0H18m0 0h3.64m-1.39 0V9.349m-16.5 11.65V9.35m0 0a3.001 3.001 0 003.75-.615A2.993 2.993 0 009.75 9.75c.896 0 1.7-.393 2.25-1.016a2.993 2.993 0 002.25 1.016c.896 0 1.7-.393 2.25-1.016a3.001 3.001 0 003.75.614m-16.5 0a3.004 3.004 0 01-.621-4.72L4.318 3.44A1.5 1.5 0 015.378 3h13.243a1.5 1.5 0 011.06.44l1.19 1.189a3 3 0 01-.621 4.72m-13.5 8.65h3.75a.75.75 0 00.75-.75V13.5a.75.75 0 00-.75-.75H6.75a.75.75 0 00-.75.75v3.75c0 .415.336.75.75.75z" />
      </svg>
    ),
    label: 'Marketplace', labelNe: 'बजार',
  },
  {
    href: '/guide',
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
      </svg>
    ),
    label: 'Waste Guide', labelNe: 'फोहोर गाइड',
  },
];

/* Bottom mobile tabs — subset */
const MOBILE_TABS = NAV.slice(0, 5);

function LeafDecoration({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 80" className={className} fill="currentColor">
      <path d="M40 4C20 4 8 22 8 40c0 8 3 20 12 28 4-12 12-22 20-28-8 8-14 18-16 30 4 2 8 2 12 2 20 0 36-16 36-36S60 4 40 4z" />
    </svg>
  );
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router   = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifOpen, setNotifOpen]     = useState(false);

  function handleSignOut() {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('accessToken');
      localStorage.removeItem('refreshToken');
    }
    router.push('/login');
  }

  return (
    <div className="min-h-screen bg-surface flex">

      {/* ── Sidebar backdrop (mobile) ────────────────────────── */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-20 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* ── Sidebar ──────────────────────────────────────────── */}
      <aside
        className={clsx(
          'fixed top-0 left-0 h-full w-64 z-30 flex flex-col',
          'transition-transform duration-300 ease-smooth-out',
          sidebarOpen ? 'translate-x-0' : '-translate-x-full',
          'lg:translate-x-0 lg:static lg:z-auto',
        )}
        style={{ background: 'linear-gradient(180deg, #1B4332 0%, #0f2b1e 100%)' }}
      >
        {/* Subtle pattern overlay */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '20px 20px' }} />

        {/* Logo */}
        <div className="relative px-5 py-5 border-b border-white/10 flex-shrink-0">
          <Link href="/dashboard" className="flex items-center gap-3" onClick={() => setSidebarOpen(false)}>
            <div className="w-9 h-9 rounded-xl flex items-center justify-center border border-white/20"
              style={{ background: 'rgba(82,183,136,0.25)' }}>
              <LeafDecoration className="w-5 h-5 text-primary-300" />
            </div>
            <div>
              <p className="font-extrabold text-base text-white leading-tight">Harit Sahar</p>
              <p className="text-[10px] text-primary-300 font-ne">हरित शहर</p>
            </div>
          </Link>
        </div>

        {/* Nav */}
        <nav className="relative flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
          {/* Section label */}
          <p className="text-[10px] font-bold tracking-widest uppercase text-primary-500 px-3 mb-2">Navigation</p>

          {NAV.map((item) => {
            const active = pathname === item.href || pathname.startsWith(item.href + '/');
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={clsx(
                  'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200',
                  active
                    ? 'bg-white/15 text-white shadow-inner'
                    : 'text-primary-200 hover:bg-white/8 hover:text-white',
                )}
                style={active ? { boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.1)' } : {}}
              >
                {/* Active indicator */}
                {active && (
                  <span className="absolute left-3 w-1 h-6 rounded-full bg-primary-400 -ml-3" />
                )}
                <span className={clsx('flex-shrink-0', active ? 'text-primary-300' : 'text-primary-400')}>
                  {item.icon}
                </span>
                <div className="min-w-0">
                  <p className="leading-tight truncate">{item.label}</p>
                  <p className="text-[10px] opacity-50 font-ne">{item.labelNe}</p>
                </div>
                {active && (
                  <div className="ml-auto w-1.5 h-1.5 rounded-full bg-primary-400 animate-pulse-green" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* User zone */}
        <div className="relative px-3 py-4 border-t border-white/10 space-y-1 flex-shrink-0">
          <div className="flex items-center gap-3 px-3 py-2.5 mb-1">
            <div className="avatar-sm flex-shrink-0">U</div>
            <div className="min-w-0 flex-1">
              <p className="text-white text-xs font-semibold truncate">My Account</p>
              <p className="text-primary-400 text-[10px] truncate">Household Member</p>
            </div>
          </div>
          <button
            onClick={handleSignOut}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-primary-300 hover:bg-white/8 hover:text-white transition-colors"
          >
            <svg viewBox="0 0 24 24" className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15M12 9l-3 3m0 0l3 3m-3-3h12.75" />
            </svg>
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* ── Main ─────────────────────────────────────────────── */}
      <div className="flex-1 flex flex-col min-w-0">

        {/* Top bar */}
        <header className="bg-white border-b border-gray-100 sticky top-0 z-10 flex-shrink-0"
          style={{ height: 'var(--header-height, 3.75rem)' }}>
          <div className="h-full px-4 sm:px-6 flex items-center gap-3">
            {/* Hamburger */}
            <button
              className="lg:hidden p-1.5 rounded-xl hover:bg-gray-100 text-gray-500 transition-colors"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open menu"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>

            {/* Mobile logo */}
            <Link href="/dashboard" className="lg:hidden flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-primary-gradient flex items-center justify-center">
                <LeafDecoration className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-primary-700 text-sm">Harit Sahar</span>
            </Link>

            {/* Spacer */}
            <div className="flex-1" />

            {/* Request pickup shortcut */}
            <Link
              href="/pickup"
              className="hidden sm:inline-flex items-center gap-1.5 btn-primary text-sm py-2"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
              </svg>
              Request Pickup
            </Link>

            {/* Notification bell */}
            <div className="relative">
              <button
                onClick={() => setNotifOpen(!notifOpen)}
                className="relative p-2 rounded-xl hover:bg-gray-100 text-gray-500 transition-colors"
                aria-label="Notifications"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0" />
                </svg>
                {/* Badge */}
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500 border border-white" />
              </button>

              {/* Dropdown */}
              {notifOpen && (
                <>
                  <div className="fixed inset-0 z-30" onClick={() => setNotifOpen(false)} />
                  <div className="absolute right-0 top-full mt-2 w-80 bg-white rounded-2xl shadow-card-lg border border-gray-100 z-40 overflow-hidden animate-scale-in">
                    <div className="flex items-center justify-between px-4 py-3 border-b border-gray-50">
                      <h3 className="font-semibold text-gray-900 text-sm">Notifications</h3>
                      <button className="text-xs text-primary-500 hover:text-primary-700 font-medium">Mark all read</button>
                    </div>
                    <div className="divide-y divide-gray-50">
                      {[
                        { icon: '🚲', title: 'Collector en route', desc: 'ETA 12 minutes', time: '2m ago', unread: true },
                        { icon: '🌟', title: 'You earned 50 points!', desc: 'Plastic pickup completed', time: '1h ago', unread: true },
                        { icon: '✅', title: 'Pickup completed', desc: 'Organic waste — 2.3 kg', time: '2d ago', unread: false },
                      ].map((n, i) => (
                        <div key={i} className={clsx('flex items-start gap-3 px-4 py-3 hover:bg-gray-50 cursor-pointer transition-colors', n.unread && 'bg-primary-50/50')}>
                          <span className="text-xl flex-shrink-0 mt-0.5">{n.icon}</span>
                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-semibold text-gray-800">{n.title}</p>
                            <p className="text-xs text-gray-500 mt-0.5">{n.desc}</p>
                          </div>
                          <div className="flex flex-col items-end gap-1 flex-shrink-0">
                            <span className="text-[10px] text-gray-400">{n.time}</span>
                            {n.unread && <span className="w-2 h-2 rounded-full bg-primary-400" />}
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="px-4 py-3 border-t border-gray-50 text-center">
                      <button className="text-sm text-primary-500 hover:text-primary-700 font-medium">View all notifications</button>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Avatar */}
            <div className="avatar-sm cursor-pointer hover:ring-2 hover:ring-primary-300 hover:ring-offset-1 transition-all duration-200">
              U
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-auto pb-20 lg:pb-0">
          {children}
        </main>

        {/* ── Mobile bottom tab bar ──────────────────────────── */}
        <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-10 bg-white border-t border-gray-100 flex">
          {MOBILE_TABS.map((item) => {
            const active = pathname === item.href || pathname.startsWith(item.href + '/');
            return (
              <Link
                key={item.href}
                href={item.href}
                className={clsx(
                  'flex-1 flex flex-col items-center justify-center gap-0.5 py-2.5 text-[10px] font-semibold transition-colors',
                  active ? 'text-primary-600' : 'text-gray-400',
                )}
              >
                <span className={clsx(
                  'p-1.5 rounded-xl transition-all duration-200',
                  active && 'bg-primary-50',
                )}>
                  {item.icon}
                </span>
                <span>{item.label.split(' ')[0]}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
