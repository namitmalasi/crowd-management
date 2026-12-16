import { useEffect } from "react";
import { useSiteStore } from "../store/siteStore";
import { useAnalyticsStore } from "../store/analyticsStore";
import DashboardLayout from "../components/layout/DashboardLayout";
import MetricCard from "../components/dashboard/MetricCard";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

function Overview() {
  const {
    sites,
    selectedSite,
    loading: sitesLoading,
    error: sitesError,
    fetchSites,
    selectSite,
  } = useSiteStore();

  const {
    dwell,
    footfall,
    occupancy,
    demographics,
    loading: analyticsLoading,
    errors,
    fetchAnalytics,
  } = useAnalyticsStore();

  // Fetch available sites
  useEffect(() => {
    fetchSites();
  }, [fetchSites]);

  // Fetch analytics whenever the selected site changes
  useEffect(() => {
    if (!selectedSite?.siteId) return;

    const now = new Date();

    // Temporary UTC range. We'll replace this with
    // a timezone-aware date utility in the next step.
    const start = new Date();
    start.setUTCHours(0, 0, 0, 0);

    fetchAnalytics({
      siteId: selectedSite.siteId,
      fromUtc: Math.floor(start.getTime() / 1000),
      toUtc: Math.floor(now.getTime() / 1000),
    });
  }, [selectedSite?.siteId, fetchAnalytics]);

  const formatBucketTime = (timestamp, timezone) => {
    if (!timestamp) return "";

    return new Intl.DateTimeFormat("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: timezone || "UTC",
    }).format(new Date(timestamp * 1000));
  };

  const occupancyChartData = (occupancy?.buckets || []).map((bucket) => ({
    time: formatBucketTime(bucket.utc, occupancy.timezone),
    occupancy: bucket.avg,
  }));

  const demographicsChartData = (demographics?.buckets || []).map((bucket) => ({
    time: formatBucketTime(bucket.utc, demographics.timezone),
    male: bucket.male,
    female: bucket.female,
  }));

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Overview</h1>
            <p className="mt-1 text-sm text-gray-500">
              Monitor your site's crowd activity.
            </p>
          </div>

          <select
            value={selectedSite?.siteId || ""}
            onChange={(e) => selectSite(e.target.value)}
            disabled={sitesLoading || sites.length === 0}
            className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm outline-none"
          >
            {sites.map((site) => (
              <option key={site.siteId} value={site.siteId}>
                {site.name}
              </option>
            ))}
          </select>
        </div>

        {sitesLoading && <p>Loading sites...</p>}

        {sitesError && <p className="text-sm text-red-600">{sitesError}</p>}

        {analyticsLoading && (
          <p className="text-sm text-gray-500">Loading analytics...</p>
        )}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <MetricCard
            title="Latest Occupancy"
            value={
              occupancy?.buckets?.length
                ? occupancy.buckets[occupancy.buckets.length - 1].avg
                : "--"
            }
            subtitle="Latest available bucket average"
          />

          <MetricCard
            title="Today's Footfall"
            value={footfall?.footfall ?? "--"}
            subtitle="Total entry events"
          />

          <MetricCard
            title="Average Dwell Time"
            value={
              dwell?.avgDwellMinutes != null
                ? `${Math.round(dwell.avgDwellMinutes)} min`
                : "--"
            }
            subtitle="Average visitor duration"
          />
        </div>

        {Object.entries(errors).some(([, error]) => error) && (
          <div className="rounded-lg border border-red-200 bg-red-50 p-4">
            <p className="font-medium text-red-700">
              Some analytics could not be loaded.
            </p>
            {Object.entries(errors).map(
              ([key, error]) =>
                error && (
                  <p key={key} className="mt-1 text-sm text-red-600">
                    {error}
                  </p>
                ),
            )}
          </div>
        )}

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-xl border border-gray-200 bg-white p-5">
            <h2 className="font-semibold text-gray-900">Occupancy Timeline</h2>

            <div className="mt-5 h-72">
              {occupancyChartData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={occupancyChartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="time" />
                    <YAxis />
                    <Tooltip />
                    <Line
                      type="monotone"
                      dataKey="occupancy"
                      name="Average Occupancy"
                      stroke="#2563eb"
                      strokeWidth={2}
                      dot={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              ) : (
                <p className="text-sm text-gray-500">
                  No occupancy data available.
                </p>
              )}
            </div>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-5">
            <h2 className="font-semibold text-gray-900">Gender Demographics</h2>

            <div className="mt-5 h-72">
              {demographicsChartData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={demographicsChartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="time" />
                    <YAxis />
                    <Tooltip />
                    <Legend />

                    <Line
                      type="monotone"
                      dataKey="male"
                      name="Male"
                      stroke="#2563eb"
                      strokeWidth={2}
                      dot={false}
                    />

                    <Line
                      type="monotone"
                      dataKey="female"
                      name="Female"
                      stroke="#ec4899"
                      strokeWidth={2}
                      dot={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              ) : (
                <p className="text-sm text-gray-500">
                  No demographics data available.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default Overview;
