import {
  Bell,
  ChevronDown,
  ChevronRight,
  LogOut,
  Menu,
  Plus,
  Search,
  Settings,
  User,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCareerData, useLayout } from '../context';

const ROUTE_TITLES: Record<string, string> = {
  '/': 'Dashboard',
  '/applications': 'My Applications',
  '/interviews': 'Interviews',
  '/analytics': 'Analytics',
  '/calendar': 'Calendar',
  '/profile': 'Profile',
  '/settings': 'Settings',
};

/**
 * Top navigation bar with breadcrumb, interactive search, notifications,
 * profile dropdown, and quick Add Application CTA.
 */
export function Topbar() {
  const { pathname } = useLocation();
  const { toggleSidebar } = useLayout();
  const {
    globalSearch,
    setGlobalSearch,
    notifications,
    markAllNotificationsRead,
    profile,
    openAddModal,
  } = useCareerData();

  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const notifRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  const pageTitle = ROUTE_TITLES[pathname] ?? 'Overview';

  const unreadCount = useMemo(
    () => notifications.filter((item) => !item.read).length,
    [notifications],
  );

  const initials = useMemo(() => {
    const parts = profile.fullName.trim().split(/\s+/);
    return parts
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? '')
      .join('');
  }, [profile.fullName]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (notifRef.current && !notifRef.current.contains(target)) {
        setIsNotificationsOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(target)) {
        setIsProfileOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsNotificationsOpen(false);
        setIsProfileOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-3 border-b border-slate-200/90 bg-white/95 px-4 backdrop-blur-sm sm:px-6">
      {/* Left: Mobile Drawer Trigger + Breadcrumb & Page Title */}
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={toggleSidebar}
          className="rounded-lg p-2 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 lg:hidden"
          aria-label="Open navigation menu"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div className="min-w-0">
          <div className="hidden items-center gap-1.5 whitespace-nowrap text-xs text-slate-500 lg:flex">
            <Link
              to="/"
              className="font-medium text-slate-500 transition-colors hover:text-slate-800"
            >
              CareerTrack Pro
            </Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-400" />
            <span className="truncate font-medium text-slate-700">
              {pageTitle}
            </span>
          </div>
          <h2 className="truncate text-base font-semibold tracking-tight text-slate-900 lg:text-sm">
            {pageTitle}
          </h2>
        </div>
      </div>

      {/* Right: Search, Add CTA, Notifications, Profile */}
      <div className="flex shrink-0 items-center gap-2 sm:gap-3">
        {/* Search Input */}
        <div className="relative hidden md:block md:w-48 lg:w-64 xl:w-72">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="text"
            value={globalSearch}
            onChange={(e) => setGlobalSearch(e.target.value)}
            placeholder="Search company, role, location..."
            aria-label="Search applications"
            className="h-9 w-full rounded-lg border border-slate-200 bg-slate-50 pr-8 pl-9 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/15 focus:outline-none"
          />
          {globalSearch ? (
            <button
              type="button"
              onClick={() => setGlobalSearch('')}
              className="absolute top-1/2 right-2 -translate-y-1/2 rounded p-0.5 text-slate-400 hover:bg-slate-200/70 hover:text-slate-700"
              aria-label="Clear search"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          ) : null}
        </div>

        {/* Add Application Button */}
        <button
          type="button"
          onClick={openAddModal}
          className="inline-flex h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-indigo-600 px-3 text-sm font-medium text-white shadow-xs transition-all hover:bg-indigo-700 active:scale-[0.99]"
        >
          <Plus className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span className="hidden sm:inline">Add Application</span>
        </button>

        {/* Notifications Dropdown */}
        <div className="relative" ref={notifRef}>
          <button
            type="button"
            onClick={() => {
              setIsNotificationsOpen((prev) => !prev);
              setIsProfileOpen(false);
            }}
            className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900"
            aria-label="Notifications"
            aria-expanded={isNotificationsOpen}
          >
            <Bell className="h-4 w-4" aria-hidden="true" />
            {unreadCount > 0 ? (
              <span className="absolute top-1.5 right-1.5 flex h-2 w-2 rounded-full bg-indigo-600 ring-2 ring-white" />
            ) : null}
          </button>

          {isNotificationsOpen ? (
            <div className="absolute right-0 mt-2 w-80 origin-top-right rounded-xl border border-slate-200 bg-white p-2 shadow-lg ring-1 ring-slate-950/5">
              <div className="flex items-center justify-between border-b border-slate-100 px-3 py-2">
                <span className="text-xs font-semibold text-slate-900">
                  Notifications ({unreadCount} unread)
                </span>
                {unreadCount > 0 ? (
                  <button
                    type="button"
                    onClick={markAllNotificationsRead}
                    className="text-xs font-medium text-indigo-600 hover:text-indigo-700"
                  >
                    Mark all read
                  </button>
                ) : null}
              </div>

              <div className="mt-1 max-h-72 space-y-1 overflow-y-auto">
                {notifications.map((item) => (
                  <div
                    key={item.id}
                    className={`rounded-lg px-3 py-2.5 text-left transition-colors ${
                      item.read ? 'bg-white' : 'bg-indigo-50/50'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-xs font-semibold text-slate-900">
                        {item.title}
                      </p>
                      <span className="shrink-0 text-[11px] text-slate-400">
                        {item.timeAgo}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-slate-600">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ) : null}
        </div>

        {/* Profile Dropdown */}
        <div className="relative" ref={profileRef}>
          <button
            type="button"
            onClick={() => {
              setIsProfileOpen((prev) => !prev);
              setIsNotificationsOpen(false);
            }}
            className="flex h-9 items-center gap-2 rounded-lg border border-slate-200 bg-white pr-2 pl-1.5 text-left transition-colors hover:bg-slate-50"
            aria-label="Open profile menu"
            aria-expanded={isProfileOpen}
          >
            <span className="flex h-6.5 w-6.5 items-center justify-center rounded-md bg-slate-900 text-[11px] font-semibold text-white">
              {initials || 'PS'}
            </span>
            <span className="hidden max-w-[120px] truncate text-xs font-medium text-slate-700 lg:block">
              {profile.fullName}
            </span>
            <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
          </button>

          {isProfileOpen ? (
            <div className="absolute right-0 mt-2 w-56 origin-top-right rounded-xl border border-slate-200 bg-white p-1.5 shadow-lg ring-1 ring-slate-950/5">
              <div className="border-b border-slate-100 px-3 py-2">
                <p className="truncate text-xs font-semibold text-slate-900">
                  {profile.fullName}
                </p>
                <p className="truncate text-[11px] text-slate-500">
                  {profile.email}
                </p>
              </div>
              <div className="mt-1 space-y-0.5">
                <Link
                  to="/profile"
                  onClick={() => setIsProfileOpen(false)}
                  className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100"
                >
                  <User className="h-3.5 w-3.5 text-slate-500" />
                  <span>View Profile</span>
                </Link>
                <Link
                  to="/settings"
                  onClick={() => setIsProfileOpen(false)}
                  className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100"
                >
                  <Settings className="h-3.5 w-3.5 text-slate-500" />
                  <span>Workspace Settings</span>
                </Link>
                <div className="my-1 border-t border-slate-100" />
                <Link
                  to="/login"
                  onClick={() => setIsProfileOpen(false)}
                  className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100"
                >
                  <LogOut className="h-3.5 w-3.5 text-slate-500" />
                  <span>Sign in / Switch account</span>
                </Link>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </header>
  );
}
