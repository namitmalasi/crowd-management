import { useEffect } from "react";
import DashboardLayout from "../components/layout/DashboardLayout";
import { useSiteStore } from "../store/siteStore";
import { useEntriesStore } from "../store/entriesStore";

function CrowdEntries() {
  const { sites, selectedSite, fetchSites } = useSiteStore();

  const {
    records,
    totalRecords,
    totalPages,
    pageNumber,
    pageSize,
    loading,
    error,
    fetchEntries,
  } = useEntriesStore();

  useEffect(() => {
    if (sites.length === 0) {
      fetchSites();
    }
  }, [sites.length, fetchSites]);

  useEffect(() => {
    if (!selectedSite?.siteId) return;

    const now = new Date();
    const start = new Date();
    start.setUTCHours(0, 0, 0, 0);

    fetchEntries({
      siteId: selectedSite.siteId,
      fromUtc: Math.floor(start.getTime() / 1000),
      toUtc: Math.floor(now.getTime() / 1000),
      pageSize: 10,
      pageNumber: 1,
    });
  }, [selectedSite?.siteId, fetchEntries]);

  const changePage = (nextPage) => {
    if (!selectedSite?.siteId || loading) return;

    const now = new Date();
    const start = new Date();
    start.setUTCHours(0, 0, 0, 0);

    fetchEntries({
      siteId: selectedSite.siteId,
      fromUtc: Math.floor(start.getTime() / 1000),
      toUtc: Math.floor(now.getTime() / 1000),
      pageSize,
      pageNumber: nextPage,
    });
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Crowd Entries</h1>
          <p className="mt-1 text-sm text-gray-500">
            Visitor entry and exit records.
          </p>
        </div>

        <div className="flex items-center justify-between gap-4">
          <select
            value={selectedSite?.siteId || ""}
            onChange={(e) => useSiteStore.getState().selectSite(e.target.value)}
            className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm"
          >
            {sites.map((site) => (
              <option key={site.siteId} value={site.siteId}>
                {site.name}
              </option>
            ))}
          </select>

          <p className="text-sm text-gray-500">{totalRecords} records found</p>
        </div>

        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1000px] text-left text-sm">
              <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                <tr>
                  <th className="px-5 py-4">Visitor</th>
                  <th className="px-5 py-4">Gender</th>
                  <th className="px-5 py-4">Zone</th>
                  <th className="px-5 py-4">Severity</th>
                  <th className="px-5 py-4">Entry Time</th>
                  <th className="px-5 py-4">Exit Time</th>
                  <th className="px-5 py-4">Dwell Time</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {loading ? (
                  <tr>
                    <td colSpan="7" className="px-5 py-12 text-center">
                      Loading visitor records...
                    </td>
                  </tr>
                ) : error ? (
                  <tr>
                    <td
                      colSpan="7"
                      className="px-5 py-12 text-center text-red-600"
                    >
                      {error}
                    </td>
                  </tr>
                ) : records.length === 0 ? (
                  <tr>
                    <td
                      colSpan="7"
                      className="px-5 py-12 text-center text-gray-500"
                    >
                      No visitor records available.
                    </td>
                  </tr>
                ) : (
                  records.map((record) => (
                    <tr key={`${record.personId}-${record.entryUtc}`}>
                      <td className="px-5 py-4 font-medium text-gray-900">
                        {record.personName || "Unknown"}
                      </td>

                      <td className="px-5 py-4 text-gray-500">Not provided</td>

                      <td className="px-5 py-4 text-gray-600">
                        {record.zoneName || "--"}
                      </td>

                      <td className="px-5 py-4">
                        <span className="rounded-full bg-gray-100 px-3 py-1 text-xs">
                          {record.severity || "--"}
                        </span>
                      </td>

                      <td className="px-5 py-4 text-gray-600">
                        {record.entryLocal || "--"}
                      </td>

                      <td className="px-5 py-4 text-gray-600">
                        {record.exitLocal || "Still inside"}
                      </td>

                      <td className="px-5 py-4 text-gray-600">
                        {record.dwellMinutes != null
                          ? `${record.dwellMinutes} min`
                          : "--"}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <div className="flex items-center justify-between border-t border-gray-200 px-5 py-4">
            <p className="text-sm text-gray-500">
              Page {pageNumber} of {totalPages || 1}
            </p>

            <div className="flex gap-2">
              <button
                disabled={pageNumber <= 1 || loading}
                onClick={() => changePage(pageNumber - 1)}
                className="rounded-lg border px-3 py-2 text-sm disabled:opacity-40"
              >
                Previous
              </button>

              <button
                disabled={pageNumber >= totalPages || loading}
                onClick={() => changePage(pageNumber + 1)}
                className="rounded-lg border px-3 py-2 text-sm disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default CrowdEntries;
