import { CalendarPlus, ChevronLeft, ChevronRight, Clock } from 'lucide-react';
import { useMemo, useState } from 'react';
import { DashboardHeader } from '../components';
import { useCareerData } from '../context';
import { useDocumentTitle } from '../hooks';
import { INTERVIEW_STATUS_META, formatDateTime } from '../utils/formatters';

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

/**
 * Monthly calendar view highlighting scheduled interviews and allowing month switching.
 */
export function CalendarPage() {
  useDocumentTitle('Calendar');
  const { interviews, openInterviewModal } = useCareerData();

  const [currentMonth, setCurrentMonth] = useState(() => new Date(2026, 11, 1)); // Dec 2026

  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();

  const calendarDays = useMemo(() => {
    const firstDay = new Date(year, month, 1).getDay();
    const totalDays = new Date(year, month + 1, 0).getDate();
    const cells: Array<{ day: number | null; isoDate: string | null }> = [];

    for (let i = 0; i < firstDay; i += 1) {
      cells.push({ day: null, isoDate: null });
    }

    for (let day = 1; day <= totalDays; day += 1) {
      const mm = String(month + 1).padStart(2, '0');
      const dd = String(day).padStart(2, '0');
      cells.push({ day, isoDate: `${year}-${mm}-${dd}` });
    }

    return cells;
  }, [year, month]);

  const interviewsByDate = useMemo(() => {
    const map = new Map<string, typeof interviews>();
    for (const item of interviews) {
      const dateKey = item.scheduledAt.slice(0, 10);
      const list = map.get(dateKey) ?? [];
      list.push(item);
      map.set(dateKey, list);
    }
    return map;
  }, [interviews]);

  const monthLabel = currentMonth.toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  });

  return (
    <div className="space-y-6">
      <DashboardHeader
        title="Interview Calendar"
        subtitle="Plan preparation windows around your upcoming interview dates."
        actions={
          <button
            type="button"
            onClick={openInterviewModal}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 text-sm font-medium text-white shadow-xs transition-colors hover:bg-indigo-700"
          >
            <CalendarPlus className="h-4 w-4" aria-hidden="true" />
            <span>Schedule Interview</span>
          </button>
        }
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Calendar Grid */}
        <section className="rounded-xl border border-slate-200/90 bg-white p-5 shadow-2xs lg:col-span-2">
          <div className="flex items-center justify-between pb-4">
            <h3 className="text-base font-semibold text-slate-900">
              {monthLabel}
            </h3>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setCurrentMonth(new Date(year, month - 1, 1))}
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50"
                aria-label="Previous month"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setCurrentMonth(new Date(year, month + 1, 1))}
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50"
                aria-label="Next month"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-1 text-center text-xs font-semibold text-slate-500">
            {WEEKDAYS.map((dayName) => (
              <div key={dayName} className="py-2">
                {dayName}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1.5">
            {calendarDays.map((cell, idx) => {
              if (!cell.day || !cell.isoDate) {
                return (
                  <div
                    key={`empty-${idx}`}
                    className="h-20 rounded-lg bg-slate-50/50 sm:h-24"
                  />
                );
              }
              const dayEvents = interviewsByDate.get(cell.isoDate) ?? [];
              return (
                <div
                  key={cell.isoDate}
                  className={`flex h-20 flex-col rounded-lg border p-1.5 sm:h-24 ${
                    dayEvents.length > 0
                      ? 'border-indigo-200 bg-indigo-50/40'
                      : 'border-slate-100 bg-white'
                  }`}
                >
                  <span className="text-xs font-medium text-slate-700">
                    {cell.day}
                  </span>
                  <div className="mt-1 space-y-1 overflow-y-auto">
                    {dayEvents.map((ev) => (
                      <div
                        key={ev.id}
                        className="truncate rounded bg-indigo-600 px-1.5 py-0.5 text-[10px] font-medium text-white"
                        title={`${ev.company} — ${ev.interviewType}`}
                      >
                        {ev.company}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Agenda Sidebar */}
        <section className="rounded-xl border border-slate-200/90 bg-white p-5 shadow-2xs">
          <h3 className="text-base font-semibold text-slate-900">
            Scheduled Agenda
          </h3>
          <p className="text-xs text-slate-500">
            All upcoming and recent interview events
          </p>

          <div className="mt-4 space-y-3">
            {interviews.map((item) => {
              const { date, time } = formatDateTime(item.scheduledAt);
              const meta = INTERVIEW_STATUS_META[item.status];
              return (
                <div
                  key={item.id}
                  className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-semibold text-slate-900">
                      {item.company}
                    </p>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${meta.badgeClass}`}
                    >
                      {meta.label}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-slate-600">
                    {item.interviewType}
                  </p>
                  <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-slate-500">
                    <Clock className="h-3.5 w-3.5 text-indigo-500" />
                    <span>
                      {date} {time ? `· ${time}` : ''}
                    </span>
                  </p>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}

