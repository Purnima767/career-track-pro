import type { ApplicationStatus, InterviewStatus } from '../types';

export interface StatusMeta {
  label: string;
  badgeClass: string;
  dotClass: string;
  chartColor: string;
}

export const APPLICATION_STATUS_META: Record<ApplicationStatus, StatusMeta> = {
  SAVED: {
    label: 'Saved',
    badgeClass: 'bg-slate-100 text-slate-700 ring-1 ring-inset ring-slate-200',
    dotClass: 'bg-slate-400',
    chartColor: '#64748b',
  },
  APPLIED: {
    label: 'Applied',
    badgeClass: 'bg-blue-50 text-blue-700 ring-1 ring-inset ring-blue-200',
    dotClass: 'bg-blue-500',
    chartColor: '#3b82f6',
  },
  ONLINE_ASSESSMENT: {
    label: 'Assessment',
    badgeClass: 'bg-amber-50 text-amber-700 ring-1 ring-inset ring-amber-200',
    dotClass: 'bg-amber-500',
    chartColor: '#f59e0b',
  },
  INTERVIEW: {
    label: 'Interview',
    badgeClass: 'bg-indigo-50 text-indigo-700 ring-1 ring-inset ring-indigo-200',
    dotClass: 'bg-indigo-500',
    chartColor: '#6366f1',
  },
  OFFER: {
    label: 'Offer',
    badgeClass:
      'bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-200',
    dotClass: 'bg-emerald-500',
    chartColor: '#10b981',
  },
  REJECTED: {
    label: 'Rejected',
    badgeClass: 'bg-rose-50 text-rose-700 ring-1 ring-inset ring-rose-200',
    dotClass: 'bg-rose-500',
    chartColor: '#f43f5e',
  },
  WITHDRAWN: {
    label: 'Withdrawn',
    badgeClass: 'bg-zinc-100 text-zinc-600 ring-1 ring-inset ring-zinc-200',
    dotClass: 'bg-zinc-400',
    chartColor: '#a1a1aa',
  },
};

export const INTERVIEW_STATUS_META: Record<
  InterviewStatus,
  { label: string; badgeClass: string }
> = {
  CONFIRMED: {
    label: 'Confirmed',
    badgeClass:
      'bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-200',
  },
  SCHEDULED: {
    label: 'Scheduled',
    badgeClass: 'bg-indigo-50 text-indigo-700 ring-1 ring-inset ring-indigo-200',
  },
  RESCHEDULED: {
    label: 'Rescheduled',
    badgeClass: 'bg-amber-50 text-amber-700 ring-1 ring-inset ring-amber-200',
  },
  COMPLETED: {
    label: 'Completed',
    badgeClass: 'bg-slate-100 text-slate-700 ring-1 ring-inset ring-slate-200',
  },
};

export function formatShortDate(isoDate: string): string {
  const parsed = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return parsed.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function formatDateTime(isoDateTime: string): {
  date: string;
  time: string;
} {
  const parsed = new Date(isoDateTime);
  if (Number.isNaN(parsed.getTime())) {
    return { date: isoDateTime, time: '' };
  }
  return {
    date: parsed.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }),
    time: parsed.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
    }),
  };
}

