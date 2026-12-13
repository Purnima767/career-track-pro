import { Award, CheckCircle2, TrendingUp, Users } from 'lucide-react';
import {
  ApplicationChart,
  DashboardHeader,
  StatCard,
  StatusDistributionChart,
} from '../components';
import { useCareerData } from '../context';
import { useDocumentTitle } from '../hooks';

/**
 * Dedicated analytics route showcasing funnel conversion and pipeline velocity.
 */
export function AnalyticsPage() {
  useDocumentTitle('Analytics');
  const { applications, monthlyActivity, conversionFunnel } = useCareerData();

  const activeCount = applications.filter(
    (a) =>
      a.status === 'APPLIED' ||
      a.status === 'ONLINE_ASSESSMENT' ||
      a.status === 'INTERVIEW',
  ).length;
  const offerCount = applications.filter((a) => a.status === 'OFFER').length;
  const interviewRate = applications.length
    ? Math.round(
        (applications.filter(
          (a) => a.status === 'INTERVIEW' || a.status === 'OFFER',
        ).length /
          applications.length) *
          100,
      )
    : 0;

  return (
    <div className="space-y-6">
      <DashboardHeader
        title="Pipeline Analytics"
        subtitle="Visualize submission trends, conversion rates, and stage distribution."
      />

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Tracked Roles"
          value={applications.length}
          changePercent="+18.4%"
          description="Total pipeline entries"
          icon={TrendingUp}
          accentClass="bg-indigo-50 text-indigo-600"
        />
        <StatCard
          title="Interview Reach Rate"
          value={`${interviewRate}%`}
          changePercent="+6.2%"
          description="Reached interview or offer"
          icon={Users}
          accentClass="bg-blue-50 text-blue-600"
        />
        <StatCard
          title="Active Pipeline"
          value={activeCount}
          changePercent="+12.0%"
          description="Awaiting next milestone"
          icon={CheckCircle2}
          accentClass="bg-amber-50 text-amber-600"
        />
        <StatCard
          title="Offers Extended"
          value={offerCount}
          changePercent="+100%"
          description="Ready for evaluation"
          icon={Award}
          accentClass="bg-emerald-50 text-emerald-600"
        />
      </section>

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
    </div>
  );
}

