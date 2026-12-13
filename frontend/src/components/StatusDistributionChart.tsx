import { useMemo } from 'react';
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import type { ApplicationStatus, JobApplication } from '../types';
import { APPLICATION_STATUS_META } from '../utils/formatters';

interface StatusDistributionChartProps {
  applications: JobApplication[];
}

/**
 * Donut chart summarizing current application pipeline breakdown by status.
 */
export function StatusDistributionChart({
  applications,
}: StatusDistributionChartProps) {
  const chartData = useMemo(() => {
    const counts = new Map<ApplicationStatus, number>();
    for (const app of applications) {
      counts.set(app.status, (counts.get(app.status) ?? 0) + 1);
    }

    return (Object.keys(APPLICATION_STATUS_META) as ApplicationStatus[])
      .map((status) => {
        const value = counts.get(status) ?? 0;
        return {
          status,
          name: APPLICATION_STATUS_META[status].label,
          value,
          color: APPLICATION_STATUS_META[status].chartColor,
        };
      })
      .filter((entry) => entry.value > 0);
  }, [applications]);

  return (
    <section className="flex flex-col justify-between rounded-xl border border-slate-200/90 bg-white p-5 shadow-2xs">
      <div>
        <h3 className="text-base font-semibold text-slate-900">
          Status Distribution
        </h3>
        <p className="text-xs text-slate-500">
          Current breakdown across {applications.length} tracked roles
        </p>
      </div>

      <div className="relative my-3 h-52 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={chartData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={52}
              outerRadius={78}
              paddingAngle={3}
              stroke="none"
            >
              {chartData.map((entry) => (
                <Cell key={entry.status} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: '#0f172a',
                border: 'none',
                borderRadius: '10px',
                color: '#f8fafc',
                fontSize: '12px',
              }}
            />
          </PieChart>
        </ResponsiveContainer>

        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl font-semibold text-slate-900 tabular-nums">
            {applications.length}
          </span>
          <span className="text-[11px] font-medium text-slate-500">Total</span>
        </div>
      </div>

      <ul className="grid grid-cols-2 gap-x-4 gap-y-2 border-t border-slate-100 pt-3">
        {chartData.map((entry) => {
          const percent = applications.length
            ? Math.round((entry.value / applications.length) * 100)
            : 0;
          return (
            <li
              key={entry.status}
              className="flex items-center justify-between text-xs"
            >
              <span className="flex items-center gap-2 truncate text-slate-600">
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: entry.color }}
                />
                <span className="truncate">{entry.name}</span>
              </span>
              <span className="font-semibold text-slate-900 tabular-nums">
                {entry.value}{' '}
                <span className="font-normal text-slate-400">({percent}%)</span>
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

