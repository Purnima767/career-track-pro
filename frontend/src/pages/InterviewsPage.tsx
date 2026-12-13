import { CalendarClock, CalendarPlus, Clock, UserCheck, Video } from 'lucide-react';
import { useMemo, useState } from 'react';
import { DashboardHeader } from '../components';
import { useCareerData } from '../context';
import { useDocumentTitle } from '../hooks';
import type { InterviewStatus } from '../types';
import { INTERVIEW_STATUS_META, formatDateTime } from '../utils/formatters';

type InterviewFilter = 'ALL' | 'UPCOMING' | 'COMPLETED';

/**
 * Full interview schedule management page.
 */
export function InterviewsPage() {
  useDocumentTitle('Interviews');
  const { interviews, openInterviewModal } = useCareerData();
  const [filter, setFilter] = useState<InterviewFilter>('ALL');

  const filteredInterviews = useMemo(() => {
    return interviews.filter((item) => {
      if (filter === 'UPCOMING') return item.status !== 'COMPLETED';
      if (filter === 'COMPLETED') return item.status === 'COMPLETED';
      return true;
    });
  }, [interviews, filter]);

  const filterTabs: Array<{ id: InterviewFilter; label: string }> = [
    { id: 'ALL', label: `All (${interviews.length})` },
    {
      id: 'UPCOMING',
      label: `Upcoming (${interviews.filter((i) => i.status !== 'COMPLETED').length})`,
    },
    {
      id: 'COMPLETED',
      label: `Completed (${interviews.filter((i) => i.status === 'COMPLETED').length})`,
    },
  ];

  return (
    <div className="space-y-6">
      <DashboardHeader
        title="Interviews"
        subtitle="Coordinate upcoming interview rounds, interviewers, and prep notes."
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

      {/* Filter Tabs */}
      <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1 shadow-2xs">
        {filterTabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setFilter(tab.id)}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors ${
              filter === tab.id
                ? 'bg-slate-900 text-white shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Interview Cards Grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {filteredInterviews.map((item) => {
          const { date, time } = formatDateTime(item.scheduledAt);
          const statusMeta =
            INTERVIEW_STATUS_META[item.status as InterviewStatus];
          return (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200/90 bg-white p-5 shadow-2xs transition-all hover:border-slate-300 hover:shadow-sm"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-base font-semibold text-slate-900">
                      {item.company}
                    </h3>
                    <p className="text-sm text-slate-600">{item.role}</p>
                  </div>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${statusMeta.badgeClass}`}
                  >
                    {statusMeta.label}
                  </span>
                </div>

                <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-600">
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarClock className="h-4 w-4 text-indigo-500" />
                    <span>{date}</span>
                  </span>
                  {time ? (
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-4 w-4 text-slate-400" />
                      <span>{time}</span>
                    </span>
                  ) : null}
                  <span className="inline-flex items-center gap-1.5 font-medium text-slate-800">
                    <Video className="h-4 w-4 text-slate-400" />
                    <span>{item.interviewType}</span>
                  </span>
                </div>

                {item.interviewer ? (
                  <p className="mt-2.5 inline-flex items-center gap-1.5 text-xs text-slate-500">
                    <UserCheck className="h-3.5 w-3.5 text-slate-400" />
                    <span>Interviewer: {item.interviewer}</span>
                  </p>
                ) : null}
              </div>

              {item.notes ? (
                <p className="mt-4 rounded-lg bg-slate-50 p-3 text-xs leading-relaxed text-slate-600">
                  {item.notes}
                </p>
              ) : null}
            </article>
          );
        })}
      </div>
    </div>
  );
}
