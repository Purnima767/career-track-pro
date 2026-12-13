import { CalendarClock, Clock, Plus, Video } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCareerData } from '../context';
import type { InterviewItem } from '../types';
import { INTERVIEW_STATUS_META, formatDateTime } from '../utils/formatters';

interface UpcomingInterviewsProps {
  interviews: InterviewItem[];
  limit?: number;
}

/**
 * Displays upcoming interview rounds with company, role, date/time, type, and status.
 */
export function UpcomingInterviews({
  interviews,
  limit = 4,
}: UpcomingInterviewsProps) {
  const { openInterviewModal } = useCareerData();

  const visibleInterviews = interviews.slice(0, limit);

  return (
    <section className="flex flex-col rounded-xl border border-slate-200/90 bg-white p-5 shadow-2xs">
      <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-4">
        <div>
          <h3 className="text-base font-semibold text-slate-900">
            Upcoming Interviews
          </h3>
          <p className="text-xs text-slate-500">
            Next scheduled conversations &amp; technical rounds
          </p>
        </div>

        <button
          type="button"
          onClick={openInterviewModal}
          className="inline-flex h-8 items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-indigo-600"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>Schedule</span>
        </button>
      </div>

      <div className="mt-4 flex-1 space-y-3">
        {visibleInterviews.length === 0 ? (
          <div className="rounded-lg border border-dashed border-slate-200 p-6 text-center text-xs text-slate-500">
            No upcoming interviews scheduled.
          </div>
        ) : (
          visibleInterviews.map((item) => {
            const { date, time } = formatDateTime(item.scheduledAt);
            const statusMeta = INTERVIEW_STATUS_META[item.status];
            return (
              <article
                key={item.id}
                className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5 transition-colors hover:border-slate-200 hover:bg-slate-50"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-slate-900">
                      {item.company}
                    </p>
                    <p className="truncate text-xs text-slate-600">
                      {item.role}
                    </p>
                  </div>

                  <span
                    className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-medium ${statusMeta.badgeClass}`}
                  >
                    {statusMeta.label}
                  </span>
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarClock className="h-3.5 w-3.5 text-indigo-500" />
                    <span>{date}</span>
                  </span>
                  {time ? (
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5 text-slate-400" />
                      <span>{time}</span>
                    </span>
                  ) : null}
                  <span className="inline-flex items-center gap-1.5 font-medium text-slate-700">
                    <Video className="h-3.5 w-3.5 text-slate-400" />
                    <span>{item.interviewType}</span>
                  </span>
                </div>
              </article>
            );
          })
        )}
      </div>

      <div className="mt-4 border-t border-slate-100 pt-3 text-right">
        <Link
          to="/interviews"
          className="text-xs font-semibold text-indigo-600 hover:text-indigo-700"
        >
          Manage all interviews &rarr;
        </Link>
      </div>
    </section>
  );
}

