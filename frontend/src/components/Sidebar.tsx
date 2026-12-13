import {
  BriefcaseBusiness,
  ChevronsLeft,
  ChevronsRight,
  X,
} from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { useLayout } from '../context';
import type { NavItem } from '../types';

interface SidebarProps {
  primaryItems: NavItem[];
  secondaryItems: NavItem[];
}

/**
 * Dark navy collapsible sidebar with mobile drawer support.
 */
export function Sidebar({ primaryItems, secondaryItems }: SidebarProps) {
  const {
    isSidebarOpen,
    isSidebarCollapsed,
    closeSidebar,
    toggleSidebarCollapse,
  } = useLayout();

  const renderNavLink = (item: NavItem) => {
    const Icon = item.icon;
    return (
      <NavLink
        key={item.to}
        to={item.to}
        end={item.to === '/'}
        onClick={closeSidebar}
        title={isSidebarCollapsed ? item.label : undefined}
        className={({ isActive }) =>
          `group relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-150 ${
            isSidebarCollapsed ? 'lg:justify-center lg:px-2' : ''
          } ${
            isActive
              ? 'bg-indigo-600/15 text-white ring-1 ring-inset ring-indigo-500/30'
              : 'text-slate-400 hover:bg-slate-800/70 hover:text-slate-100'
          }`
        }
      >
        {({ isActive }) => (
          <>
            {isActive ? (
              <span
                className="absolute inset-y-2 left-0 w-1 rounded-r-full bg-indigo-400"
                aria-hidden="true"
              />
            ) : null}
            <Icon
              className={`h-4 w-4 shrink-0 transition-colors ${
                isActive
                  ? 'text-indigo-400'
                  : 'text-slate-400 group-hover:text-slate-200'
              }`}
              aria-hidden="true"
            />
            <span
              className={`truncate ${isSidebarCollapsed ? 'lg:hidden' : ''}`}
            >
              {item.label}
            </span>
          </>
        )}
      </NavLink>
    );
  };

  return (
    <>
      {isSidebarOpen ? (
        <div
          className="fixed inset-0 z-30 bg-slate-950/50 backdrop-blur-[1px] lg:hidden"
          onClick={closeSidebar}
          aria-hidden="true"
        />
      ) : null}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex flex-col border-r border-slate-800/90 bg-[#0b1224] text-slate-100 transition-all duration-200 ease-out lg:static lg:translate-x-0 ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } ${isSidebarCollapsed ? 'w-64 lg:w-[76px]' : 'w-64'}`}
        aria-label="Primary Navigation"
      >
        {/* Brand Header */}
        <div
          className={`flex h-16 items-center border-b border-slate-800/80 px-4 ${
            isSidebarCollapsed ? 'lg:justify-center lg:px-2' : 'justify-between'
          }`}
        >
          <NavLink
            to="/"
            onClick={closeSidebar}
            className="flex items-center gap-2.5 overflow-hidden"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-indigo-600 text-white shadow-sm ring-1 ring-indigo-400/30">
              <BriefcaseBusiness className="h-5 w-5" aria-hidden="true" />
            </span>
            <span
              className={`flex flex-col leading-tight ${
                isSidebarCollapsed ? 'lg:hidden' : ''
              }`}
            >
              <span className="text-sm font-semibold tracking-tight text-white">
                CareerTrack Pro
              </span>
              <span className="text-[11px] font-medium text-slate-400">
                Career Pipeline
              </span>
            </span>
          </NavLink>

          <button
            type="button"
            onClick={closeSidebar}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white lg:hidden"
            aria-label="Close navigation menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation Groups */}
        <div className="flex flex-1 flex-col justify-between overflow-y-auto px-3 py-4">
          <div className="space-y-6">
            <div>
              <p
                className={`mb-2 px-3 text-[11px] font-semibold tracking-wider text-slate-500 uppercase ${
                  isSidebarCollapsed ? 'lg:hidden' : ''
                }`}
              >
                Workspace
              </p>
              <nav className="space-y-1">
                {primaryItems.map(renderNavLink)}
              </nav>
            </div>

            <div>
              <p
                className={`mb-2 px-3 text-[11px] font-semibold tracking-wider text-slate-500 uppercase ${
                  isSidebarCollapsed ? 'lg:hidden' : ''
                }`}
              >
                Account
              </p>
              <nav className="space-y-1">
                {secondaryItems.map(renderNavLink)}
              </nav>
            </div>
          </div>

          {/* Collapse Toggle (Desktop) */}
          <div className="hidden border-t border-slate-800/80 pt-3 lg:block">
            <button
              type="button"
              onClick={toggleSidebarCollapse}
              className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium text-slate-400 transition-colors hover:bg-slate-800/70 hover:text-slate-100 ${
                isSidebarCollapsed ? 'justify-center px-2' : ''
              }`}
              aria-label={
                isSidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'
              }
            >
              {isSidebarCollapsed ? (
                <ChevronsRight className="h-4 w-4" aria-hidden="true" />
              ) : (
                <>
                  <ChevronsLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Collapse sidebar</span>
                </>
              )}
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
