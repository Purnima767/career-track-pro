import { Check, Mail, MapPin, Target } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { DashboardHeader } from '../components';
import { useCareerData } from '../context';
import { useDocumentTitle } from '../hooks';

/**
 * Candidate profile and job target configuration view (frontend UI state).
 */
export function ProfilePage() {
  useDocumentTitle('Profile');
  const { profile, updateProfile } = useCareerData();

  const [fullName, setFullName] = useState(profile.fullName);
  const [headline, setHeadline] = useState(profile.headline);
  const [email, setEmail] = useState(profile.email);
  const [location, setLocation] = useState(profile.location);
  const [preferredWorkMode, setPreferredWorkMode] = useState(
    profile.preferredWorkMode,
  );
  const [weeklyGoal, setWeeklyGoal] = useState(profile.weeklyApplicationGoal);
  const [savedBanner, setSavedBanner] = useState(false);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    updateProfile({
      ...profile,
      fullName,
      headline,
      email,
      location,
      preferredWorkMode,
      weeklyApplicationGoal: weeklyGoal,
    });
    setSavedBanner(true);
    setTimeout(() => setSavedBanner(false), 2500);
  };

  return (
    <div className="space-y-6">
      <DashboardHeader
        title="Candidate Profile"
        subtitle="Manage your job search goals, target roles, and workspace display details."
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Profile Summary Card */}
        <section className="rounded-xl border border-slate-200/90 bg-white p-6 shadow-2xs">
          <div className="flex items-center gap-3.5">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-900 text-lg font-semibold text-white">
              {fullName
                .trim()
                .split(/\s+/)
                .slice(0, 2)
                .map((p) => p[0]?.toUpperCase() ?? '')
                .join('')}
            </div>
            <div>
              <h3 className="text-base font-semibold text-slate-900">
                {profile.fullName}
              </h3>
              <p className="text-xs text-slate-500">{profile.headline}</p>
            </div>
          </div>

          <div className="mt-5 space-y-2.5 border-t border-slate-100 pt-4 text-xs text-slate-600">
            <p className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-slate-400" />
              <span>{profile.email}</span>
            </p>
            <p className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-slate-400" />
              <span>
                {profile.location} · {profile.preferredWorkMode}
              </span>
            </p>
            <p className="flex items-center gap-2">
              <Target className="h-4 w-4 text-indigo-500" />
              <span>
                Weekly target: {profile.weeklyApplicationGoal} applications
              </span>
            </p>
          </div>

          <div className="mt-5 border-t border-slate-100 pt-4">
            <p className="text-xs font-semibold tracking-wide text-slate-500 uppercase">
              Target Roles
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {profile.targetRoles.map((role) => (
                <span
                  key={role}
                  className="rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-medium text-indigo-700"
                >
                  {role}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Edit Profile Form */}
        <section className="rounded-xl border border-slate-200/90 bg-white p-6 shadow-2xs lg:col-span-2">
          <h3 className="text-base font-semibold text-slate-900">
            Profile Details
          </h3>
          <p className="text-xs text-slate-500">
            Updates reflect across your navigation header immediately.
          </p>

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700">
                  Full Name
                </label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="h-9 w-full rounded-lg border border-slate-200 px-3 text-sm text-slate-900 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15 focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700">
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-9 w-full rounded-lg border border-slate-200 px-3 text-sm text-slate-900 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700">
                Headline
              </label>
              <input
                type="text"
                value={headline}
                onChange={(e) => setHeadline(e.target.value)}
                className="h-9 w-full rounded-lg border border-slate-200 px-3 text-sm text-slate-900 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700">
                  Location
                </label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="h-9 w-full rounded-lg border border-slate-200 px-3 text-sm text-slate-900 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15 focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700">
                  Preferred Mode
                </label>
                <select
                  value={preferredWorkMode}
                  onChange={(e) =>
                    setPreferredWorkMode(
                      e.target.value as 'Remote' | 'Hybrid' | 'On-site',
                    )
                  }
                  className="h-9 w-full rounded-lg border border-slate-200 bg-white px-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15 focus:outline-none"
                >
                  <option value="Remote">Remote</option>
                  <option value="Hybrid">Hybrid</option>
                  <option value="On-site">On-site</option>
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700">
                  Weekly Goal
                </label>
                <input
                  type="number"
                  min={1}
                  max={50}
                  value={weeklyGoal}
                  onChange={(e) => setWeeklyGoal(Number(e.target.value))}
                  className="h-9 w-full rounded-lg border border-slate-200 px-3 text-sm text-slate-900 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15 focus:outline-none"
                />
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-slate-100 pt-4">
              {savedBanner ? (
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700">
                  <Check className="h-4 w-4" />
                  Profile preferences updated
                </span>
              ) : (
                <span />
              )}
              <button
                type="submit"
                className="h-9 rounded-lg bg-indigo-600 px-4 text-sm font-medium text-white shadow-xs hover:bg-indigo-700"
              >
                Save Profile
              </button>
            </div>
          </form>
        </section>
      </div>
    </div>
  );
}

