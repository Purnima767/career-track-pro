import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { ConversionStage, MonthlyActivityPoint } from '../types';

interface ApplicationChartProps {
  monthlyActivity: MonthlyActivityPoint[];
  conversionFunnel: ConversionStage[];
}

/**
 * Renders monthly application velocity and interview conversion funnel charts via Recharts.
 */
export function ApplicationChart({
  monthlyActivity,
  conversionFunnel,
}: ApplicationChartProps) {
  return (
    <section className="rounded-xl border border-slate-200/90 bg-white p-5 shadow-2xs">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-base font-semibold text-slate-900">
            Application Activity &amp; Conversion
          </h3>
          <p className="text-xs text-slate-500">
            6-month submission velocity alongside stage-to-stage conversion
          </p>
        </div>

        <div className="flex items-center gap-4 text-xs text-slate-600">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-indigo-500" />
            Applications
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
            Interviews
          </span>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-6 xl:grid-cols-5">
        {/* Monthly Activity Area Chart */}
        <div className="h-64 w-full xl:col-span-3">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={monthlyActivity}
              margin={{ top: 8, right: 16, left: -20, bottom: 0 }}
            >
              <defs>
                <linearGradient id="appsGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.22} />
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
                <linearGradient
                  id="interviewsGradient"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.22} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="#e2e8f0"
              />
              <XAxis
                dataKey="month"
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#64748b', fontSize: 12 }}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#64748b', fontSize: 12 }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0f172a',
                  border: 'none',
                  borderRadius: '10px',
                  color: '#f8fafc',
                  fontSize: '12px',
                }}
              />
              <Area
                type="monotone"
                dataKey="applications"
                name="Applications"
                stroke="#6366f1"
                strokeWidth={2.2}
                fillOpacity={1}
                fill="url(#appsGradient)"
                animationDuration={400}
              />
              <Area
                type="monotone"
                dataKey="interviews"
                name="Interviews"
                stroke="#10b981"
                strokeWidth={2.2}
                fillOpacity={1}
                fill="url(#interviewsGradient)"
                animationDuration={400}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Interview Conversion Bar Chart */}
        <div className="flex flex-col justify-between rounded-xl border border-slate-100 bg-slate-50/70 p-4 xl:col-span-2">
          <div>
            <p className="text-xs font-semibold tracking-wide text-slate-700 uppercase">
              Interview Conversion Funnel
            </p>
            <p className="mt-0.5 text-xs text-slate-500">
              33% of applied roles progress to interviews
            </p>
          </div>

          <div className="mt-3 h-40 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={conversionFunnel}
                layout="vertical"
                margin={{ top: 4, right: 16, left: 10, bottom: 0 }}
              >
                <XAxis type="number" hide />
                <YAxis
                  type="category"
                  dataKey="stage"
                  axisLine={false}
                  tickLine={false}
                  width={78}
                  tick={{ fill: '#334155', fontSize: 12, fontWeight: 500 }}
                />
                <Tooltip
                  formatter={(value, _name, props) => {
                    const rate = props?.payload?.rate ?? 0;
                    return [`${value} (${rate}%)`, 'Candidates'];
                  }}
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    border: 'none',
                    borderRadius: '10px',
                    color: '#f8fafc',
                    fontSize: '12px',
                  }}
                />
                <Bar
                  dataKey="count"
                  fill="#4f46e5"
                  radius={[0, 6, 6, 0]}
                  barSize={18}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </section>
  );
}

