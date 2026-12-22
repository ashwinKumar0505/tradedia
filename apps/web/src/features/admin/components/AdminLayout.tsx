import React, { useState } from 'react';
import {
  Activity,
  ArrowLeft,
  LayoutDashboard,
  Menu,
  MessageSquare,
  ShieldCheck,
  Users,
  X,
} from 'lucide-react';
import { BrandLogo } from '../../../components/BrandLogo';
import { ThemeToggle } from '../../../components/navigation/ThemeToggle';
import { AppLink, navigate } from '../../../lib/navigation';
import type { AdminSessionUser } from '../types';

const NAV_ITEMS = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard, exact: true },
  { href: '/admin/users', label: 'Users', icon: Users, exact: false },
  { href: '/admin/queries', label: 'Contact Queries', icon: MessageSquare, exact: true },
  { href: '/admin/operations', label: 'System Operations', icon: Activity, exact: true },
] as const;

interface AdminLayoutProps {
  pathname: string;
  adminUser: AdminSessionUser;
  children: React.ReactNode;
}

export const AdminLayout: React.FC<AdminLayoutProps> = ({ pathname, adminUser, children }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const isNavActive = (href: string, exact: boolean) =>
    exact ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);

  const renderNavLinks = (onSelect?: () => void) => (
    <nav aria-label="Admin navigation" className="space-y-1">
      {NAV_ITEMS.map(({ href, label, icon: Icon, exact }) => {
        const active = isNavActive(href, exact);
        return (
          <AppLink
            key={href}
            href={href}
            onClick={onSelect}
            aria-current={active ? 'page' : undefined}
            className={`flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors ${
              active
                ? 'bg-[#00B386] text-white dark:bg-[#00D09C] dark:text-[#04261C]'
                : 'text-[#3A5247] hover:bg-[#EEF5F1] dark:text-[#9AB0A5] dark:hover:bg-[#16241E]'
            }`}
          >
            <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{label}</span>
          </AppLink>
        );
      })}
    </nav>
  );

  return (
    <div className="min-h-screen bg-[#F3F6F4] text-slate-900 dark:bg-[#0B1310] dark:text-slate-100 flex flex-col lg:flex-row">
      {/* Mobile Header */}
      <header className="lg:hidden sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-emerald-900/10 bg-white/95 px-4 py-3 backdrop-blur dark:border-[#1E352B] dark:bg-[#101B16]/95">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close admin menu' : 'Open admin menu'}
            aria-expanded={mobileOpen}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-emerald-900/15 bg-[#EEF5F1] text-[#15241D] dark:border-[#1E352B] dark:bg-[#14231C] dark:text-white cursor-pointer"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
          <BrandLogo className="h-7" onClick={() => navigate('/admin')} />
          <span className="rounded-md bg-emerald-500/15 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#008F6B] dark:text-[#00D09C]">
            Admin
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <ThemeToggle />
          <AppLink
            href="/trade"
            className="inline-flex items-center gap-1 rounded-lg border border-emerald-900/15 px-2.5 py-1.5 text-xs font-semibold text-[#3A5247] hover:bg-[#EEF5F1] dark:border-[#1E352B] dark:text-[#9AB0A5] dark:hover:bg-[#16241E]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Tradedia</span>
          </AppLink>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-b border-emerald-900/10 bg-white px-4 py-3 dark:border-[#1E352B] dark:bg-[#101B16]">
          {renderNavLinks(() => setMobileOpen(false))}
          <div className="mt-3 border-t border-emerald-900/10 pt-3 text-xs text-[#5B7066] dark:border-[#1E352B] dark:text-[#9AB0A5]">
            Signed in as <span className="font-semibold text-[#15241D] dark:text-white">{adminUser.email}</span>
          </div>
        </div>
      )}

      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:shrink-0 lg:flex-col border-r border-emerald-900/10 bg-white dark:border-[#1E352B] dark:bg-[#101B16]">
        <div className="flex items-center justify-between gap-2 border-b border-emerald-900/10 px-5 py-4 dark:border-[#1E352B]">
          <div className="flex items-center gap-2">
            <BrandLogo className="h-8" onClick={() => navigate('/admin')} />
            <span className="rounded-md bg-emerald-500/15 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#008F6B] dark:text-[#00D09C]">
              Admin
            </span>
          </div>
          <ThemeToggle />
        </div>

        <div className="flex-1 p-4 space-y-6">
          {renderNavLinks()}

          <div className="rounded-xl border border-emerald-900/10 bg-[#F3F6F4] p-3 text-xs dark:border-[#1E352B] dark:bg-[#0B1310]">
            <div className="flex items-center gap-1.5 font-semibold text-[#15241D] dark:text-white">
              <ShieldCheck className="h-3.5 w-3.5 text-[#00B386] dark:text-[#00D09C]" aria-hidden="true" />
              <span>Admin Workspace</span>
            </div>
            <p className="mt-1 text-[11px] leading-relaxed text-[#5B7066] dark:text-[#9AB0A5]">
              Monitor user growth, subscriptions, and platform health, and manage incoming contact queries.
            </p>
          </div>
        </div>

        <div className="border-t border-emerald-900/10 p-4 space-y-3 dark:border-[#1E352B]">
          <div className="px-1">
            <p className="truncate text-xs font-bold text-[#15241D] dark:text-white">{adminUser.name}</p>
            <p className="truncate text-[11px] text-[#5B7066] dark:text-[#9AB0A5]">{adminUser.email}</p>
          </div>
          <AppLink
            href="/trade"
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-900/15 bg-[#EEF5F1] px-3 py-2 text-xs font-bold text-[#15241D] transition-colors hover:border-[#00B386] dark:border-[#1E352B] dark:bg-[#14231C] dark:text-[#E9F2EE]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Tradedia</span>
          </AppLink>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8">
        <div className="mx-auto max-w-6xl">{children}</div>
      </main>
    </div>
  );
};
