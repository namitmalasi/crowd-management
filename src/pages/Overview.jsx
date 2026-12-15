import { Users, UserCheck, Clock, TrendingUp } from "lucide-react";

import DashboardLayout from "../components/layout/DashboardLayout";
import MetricCard from "../components/dashboard/MetricCard";

function Overview() {
  // Temporary sample data.
  // We will replace this with actual API responses.
  const metrics = [
    {
      title: "Live Occupancy",
      value: "1,248",
      subtitle: "Currently inside the venue",
      icon: Users,
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Today's Footfall",
      value: "3,842",
      subtitle: "Total visitors today",
      icon: UserCheck,
      color: "bg-purple-50 text-purple-600",
    },
    {
      title: "Average Dwell Time",
      value: "42 min",
      subtitle: "Average visitor duration",
      icon: Clock,
      color: "bg-orange-50 text-orange-600",
    },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Page Heading */}
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Overview</h1>

          <p className="mt-1 text-sm text-slate-500">
            Real-time crowd analytics and venue insights.
          </p>
        </div>

        {/* Metric Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {metrics.map((metric) => (
            <MetricCard key={metric.title} {...metric} />
          ))}
        </div>

        {/* Occupancy Chart Placeholder */}
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-semibold text-slate-900">
                Occupancy Timeline
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Visitor occupancy over time
              </p>
            </div>

            <TrendingUp className="text-blue-600" />
          </div>

          <div className="mt-6 flex h-64 items-center justify-center rounded-lg bg-slate-50">
            <p className="text-sm text-slate-400">
              Occupancy chart will appear here
            </p>
          </div>
        </div>

        {/* Demographics Placeholder */}
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="font-semibold text-slate-900">Demographics</h2>

          <p className="mt-1 text-sm text-slate-500">
            Male vs Female visitor distribution
          </p>

          <div className="mt-6 flex h-64 items-center justify-center rounded-lg bg-slate-50">
            <p className="text-sm text-slate-400">
              Demographics chart will appear here
            </p>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default Overview;
