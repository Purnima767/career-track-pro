import {
  ArrowLeft,
  BarChart3,
  BriefcaseBusiness,
  CalendarClock,
  CheckCircle2,
  ShieldCheck,
} from 'lucide-react';
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

interface AuthLayoutProps {
  title: string;
  subtitle: string;
  children: ReactNode;
}

const HIGHLIGHTS = [
  {
    icon: CheckCircle2,
    title: 'Structured Pipeline Tracking',
    description:
      'Organize saved roles, assessments, interviews, and offers in one place.',
  },
  {
    icon: CalendarClock,
    title: 'Interview Readiness',
    description:
      'Coordinate interview rounds, interviewers, and prep notes without clutter.',
  },
  {
    icon: BarChart3,
    title: 'Conversion Analytics',
    description:
      'Measure response velocity and interview conversion across every stage.',
  },
];

/**
 * Split-screen SaaS authentication layout matching the dark navy & clean white
 * aesthetic of CareerTrack Pro.
 */
export function AuthLayout({ title, subtitle, children }: AuthLayoutProps) {
  return (
    <div className="flex min-h-screen w-full overflow-x-hidden bg-white text-slate-900">
      {/* Left Brand Showcase (Desktop lg+) */}
      <aside className="relative hidden flex-col justify-between overflow-hidden bg-[#0b1224] p-10 text-slate-100 lg:flex lg:w-[46%] xl:w-[44%]">
        <div
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 20%, rgba(99, 102, 241, 0.35), transparent 50%), radial-gradient(circle at 80% 80%, rgba(37, 99, 235, 0.28), transparent 50%)',
          }}
          aria-hidden="true"
        />

        <div className="relative z-10">
          <Link to="/" className="inline-flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-blue-600 text-white shadow-md ring-1 ring-indigo-400/30">
              <BriefcaseBusiness className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <span className="block text-base font-semibold tracking-tight text-white">
                CareerTrack Pro
              </span>
              <span className="block text-xs text-slate-400">
                Job Application &amp; Interview Platform
              </span>
            </div>
          </Link>
        </div>

        <div className="relative z-10 my-auto max-w-md space-y-8 py-8">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 text-xs font-medium text-indigo-300">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              Focused Career Workspace
            </span>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white">
              Manage every application with clarity and momentum.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              Built for software engineers and job seekers who want Linear-grade
              clarity across applications, interviews, and offers.
            </p>
          </div>

          <ul className="space-y-4">
            {HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.title} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-800/90 text-indigo-400 ring-1 ring-slate-700/80">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-medium text-white">
                      {item.title}
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-400">
                      {item.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="relative z-10 flex items-center justify-between border-t border-slate-800/80 pt-6 text-xs text-slate-400">
          <span>CareerTrack Pro · Phase 3 Auth UI</span>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 font-medium text-slate-300 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Dashboard</span>
          </Link>
        </div>
      </aside>

      {/* Right Authentication Form Surface */}
      <main className="flex flex-1 flex-col justify-between px-4 py-6 sm:px-8 lg:px-12">
        {/* Mobile Brand Header */}
        <div className="flex items-center justify-between lg:hidden">
          <Link to="/" className="inline-flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0b1224] text-white shadow-xs">
              <BriefcaseBusiness className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="text-sm font-semibold text-slate-900">
              CareerTrack Pro
            </span>
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-slate-900"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Dashboard</span>
          </Link>
        </div>

        <div className="mx-auto my-auto w-full max-w-md py-8">
          <div className="mb-7">
            <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
              {title}
            </h1>
            <p className="mt-1.5 text-sm text-slate-600">{subtitle}</p>
          </div>

          {children}
        </div>

        <p className="text-center text-xs text-slate-400 lg:text-left">
          &copy; {new Date().getFullYear()} CareerTrack Pro. Secure workspace
          foundation.
        </p>
      </main>
    </div>
  );
}

