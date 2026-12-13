import {
  Award,
  Briefcase,
  CalendarClock,
  Clock3,
} from 'lucide-react';
import { useMemo } from 'react';
import {
  ApplicationChart,
  DashboardHeader,
  QuickActions,
  RecentApplicationsTable,
  StatCard,
  StatusDistributionChart,
  UpcomingInterviews,
} from '../components';
import { useCareerData } from '../context';
import { useDocumentTitle } from '../hooks';

/**
 * Main CareerTrack Pro SaaS overview dashboard.
 */
export function DashboardPage() {
  useDocumentTitle('Dashboard');

  const { applications, interviews, monthlyActivity, conversionFunnel } =
    useCareerData();

  const metrics = useMemo(() => {
    const total = applications.length;
    const inProgress = applications.filter(
      (app) =>
        app.status === 'APPLIED' ||
        app.status === 'ONLINE_ASSESSMENT' ||
        app.status === 'INTERVIEW',
    ).length;
    const scheduledInterviews = interviews.filter(
      (item) => item.status !== 'COMPLETED',
    ).length;
    const offers = applications.filter((app) => app.status === 'OFFER').length;

    return { total, inProgress, scheduledInterviews, offers };
  }, [applications, interviews]);

  const upcomingOnly = useMemo(
    () =>
      interviews
        .filter((item) => item.status !== 'COMPLETED')
        .sort((a, b) => a.scheduledAt.localeCompare(b.scheduledAt)),
    [interviews],
  );

  return (
    <div className="space-y-6">
      <DashboardHeader
        title="Welcome back, Purnima"
        subtitle="Track your active job pipeline, upcoming interviews, and conversion metrics."
        actions={<QuickActions />}
      />

      {/* KPI Stat Cards */}
      <section
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
        aria-label="Key metrics"
      >
        <StatCard
          title="Total Applications"
          value={metrics.total}
          changePercent="+18.4%"
          trend="up"
          description="vs. previous 30 days"
          icon={Briefcase}
          accentClass="bg-indigo-50 text-indigo-600"
        />
        <StatCard
          title="Applications in Progress"
          value={metrics.inProgress}
          changePercent="+12.0%"
          trend="up"
          description="Active review & rounds"
          icon={Clock3}
          accentClass="bg-blue-50 text-blue-600"
        />
        <StatCard
          title="Interviews Scheduled"
          value={metrics.scheduledInterviews}
          changePercent="+25.0%"
          trend="up"
          description="Upcoming calendar rounds"
          icon={CalendarClock}
          accentClass="bg-amber-50 text-amber-600"
        />
        <StatCard
          title="Offers Received"
          value={metrics.offers}
          changePercent="+100%"
          trend="up"
          description="Active offer packages"
          icon={Award}
          accentClass="bg-emerald-50 text-emerald-600"
        />
      </section>

      {/* Recharts Analytics Section */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <ApplicationChart
            monthlyActivity={monthlyActivity}
            conversionFunnel={conversionFunnel}
          />
        </div>
        <div className="lg:col-span-1">
          <StatusDistributionChart applications={applications} />
        </div>
      </div>

      {/* Recent Applications & Upcoming Interviews */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <RecentApplicationsTable defaultPageSize={5} />
        </div>
        <div className="xl:col-span-1">
          <UpcomingInterviews interviews={upcomingOnly} limit={4} />
        </div>
      </div>
    </div>
  );
}
