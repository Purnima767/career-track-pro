import type { ReactNode } from 'react';

interface DashboardHeaderProps {
  title: string;
  subtitle: string;
  actions?: ReactNode;
}

/**
 * Top overview banner on the Dashboard and primary pages.
 */
export function DashboardHeader({
  title,
  subtitle,
  actions,
}: DashboardHeaderProps) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
          {title}
        </h1>
        <p className="mt-1 text-sm text-slate-600">{subtitle}</p>
      </div>
      {actions ? (
        <div className="flex flex-wrap items-center gap-2.5">{actions}</div>
      ) : null}
    </div>
  );
}

