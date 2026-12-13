import { Bell, Check, Server, Sliders } from 'lucide-react';
import { useState } from 'react';
import { DashboardHeader } from '../components';
import { useDocumentTitle } from '../hooks';
import { API_BASE_URL } from '../services';

/**
 * Workspace settings and backend environment overview page.
 */
export function SettingsPage() {
  useDocumentTitle('Settings');

  const [interviewReminders, setInterviewReminders] = useState(true);
  const [weeklyDigest, setWeeklyDigest] = useState(true);
  const [compactTables, setCompactTables] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="space-y-6">
      <DashboardHeader
        title="Workspace Settings"
        subtitle="Configure notification preferences, table density, and API environment details."
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Notification & UI Preferences */}
        <section className="rounded-xl border border-slate-200/90 bg-white p-6 shadow-2xs">
          <div className="flex items-center gap-2.5 border-b border-slate-100 pb-4">
            <Bell className="h-4 w-4 text-indigo-600" />
            <h3 className="text-base font-semibold text-slate-900">
              Preferences
            </h3>
          </div>

          <div className="mt-4 space-y-4">
            <label className="flex cursor-pointer items-center justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-slate-900">
                  Interview reminders
                </p>
                <p className="text-xs text-slate-500">
                  Highlight upcoming interviews 48 hours ahead
                </p>
              </div>
              <input
                type="checkbox"
                checked={interviewReminders}
                onChange={(e) => setInterviewReminders(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
              />
            </label>

            <label className="flex cursor-pointer items-center justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-slate-900">
                  Weekly pipeline summary
                </p>
                <p className="text-xs text-slate-500">
                  Track weekly goal progress in notifications
                </p>
              </div>
              <input
                type="checkbox"
                checked={weeklyDigest}
                onChange={(e) => setWeeklyDigest(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
              />
            </label>

            <label className="flex cursor-pointer items-center justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-slate-900">
                  Compact table rows
                </p>
                <p className="text-xs text-slate-500">
                  Prefer higher data density in application tables
                </p>
              </div>
              <input
                type="checkbox"
                checked={compactTables}
                onChange={(e) => setCompactTables(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
              />
            </label>
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
            {saved ? (
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700">
                <Check className="h-4 w-4" />
                Preferences saved
              </span>
            ) : (
              <span />
            )}
            <button
              type="button"
              onClick={handleSave}
              className="h-9 rounded-lg bg-indigo-600 px-4 text-sm font-medium text-white shadow-xs hover:bg-indigo-700"
            >
              Save Settings
            </button>
          </div>
        </section>

        {/* Backend Environment Info */}
        <section className="rounded-xl border border-slate-200/90 bg-white p-6 shadow-2xs">
          <div className="flex items-center gap-2.5 border-b border-slate-100 pb-4">
            <Server className="h-4 w-4 text-indigo-600" />
            <h3 className="text-base font-semibold text-slate-900">
              API Connection Configuration
            </h3>
          </div>

          <div className="mt-4 space-y-4 text-sm">
            <div>
              <p className="text-xs font-medium text-slate-500 uppercase">
                Configured Base URL
              </p>
              <p className="mt-1 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-xs text-slate-800">
                {API_BASE_URL}
              </p>
            </div>

            <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-800">
                <Sliders className="h-3.5 w-3.5 text-indigo-600" />
                <span>Data Source Mode: Phase 2 Mock Dataset</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                Currently powered by{' '}
                <code className="rounded bg-slate-200/70 px-1 py-0.5 font-mono text-[11px]">
                  src/data/mockData.ts
                </code>{' '}
                with Axios adapters ready in{' '}
                <code className="rounded bg-slate-200/70 px-1 py-0.5 font-mono text-[11px]">
                  src/services/careerService.ts
                </code>{' '}
                for Phase 3 Spring Boot integration.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

