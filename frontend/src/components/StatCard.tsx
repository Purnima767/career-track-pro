import { ArrowDownRight, ArrowUpRight, type LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: number | string;
  changePercent: string;
  trend?: 'up' | 'down';
  description: string;
  icon: LucideIcon;
  accentClass?: string;
}

/**
 * Reusable KPI metric card with trend badge and icon container.
 */
export function StatCard({
  title,
  value,
  changePercent,
  trend = 'up',
  description,
  icon: Icon,
  accentClass = 'bg-indigo-50 text-indigo-600',
}: StatCardProps) {
  const isPositive = trend === 'up';

  return (
    <article className="group rounded-xl border border-slate-200/90 bg-white p-5 shadow-2xs transition-all duration-150 hover:border-slate-300 hover:shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium tracking-wide text-slate-500 uppercase">
            {title}
          </p>
          <p className="mt-2 text-3xl font-semibold tracking-tight text-slate-900 tabular-nums">
            {value}
          </p>
        </div>

        <span
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-transform duration-150 group-hover:scale-105 ${accentClass}`}
        >
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
      </div>

      <div className="mt-4 flex items-center gap-2 text-xs">
        <span
          className={`inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 font-semibold ${
            isPositive
              ? 'bg-emerald-50 text-emerald-700'
              : 'bg-rose-50 text-rose-700'
          }`}
        >
          {isPositive ? (
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
          )}
          {changePercent}
        </span>
        <span className="truncate text-slate-500">{description}</span>
      </div>
    </article>
  );
}

