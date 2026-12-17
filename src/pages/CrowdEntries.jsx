
import { useState } from "react";
import DashboardLayout from "../components/layout/DashboardLayout";

function CrowdEntries() {
  const [currentPage, setCurrentPage] = useState(1);

  // We'll populate this from the API in the next step.
  const entries = [];

  const pageSize = 10;
  const totalPages = Math.max(1, Math.ceil(entries.length / pageSize));

  const paginatedEntries = entries.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Crowd Entries
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            View visitor entry and exit records.
          </p>
        </div>

        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
          <div className="flex flex-col justify-between gap-2 border-b border-gray-200 p-5 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-semibold text-gray-900">
                Visitor Records
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                {entries.length} records found
              </p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[750px] text-left text-sm">
              <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                <tr>
                  <th className="px-6 py-4">Visitor Name</th>
                  <th className="px-6 py-4">Gender</th>
                  <th className="px-6 py-4">Entry Time</th>
                  <th className="px-6 py-4">Exit Time</th>
                  <th className="px-6 py-4">Dwell Time</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {paginatedEntries.length > 0 ? (
                  paginatedEntries.map((entry, index) => (
                    <tr key={entry.id || index}>
                      <td className="px-6 py-4 font-medium text-gray-900">
                        {entry.visitorName}
                      </td>
                      <td className="px-6 py-4 text-gray-600">
                        {entry.gender}
                      </td>
                      <td className="px-6 py-4 text-gray-600">
                        {entry.entryTime}
                      </td>
                      <td className="px-6 py-4 text-gray-600">
                        {entry.exitTime || "Still inside"}
                      </td>
                      <td className="px-6 py-4 text-gray-600">
                        {entry.dwellTime}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="5"
                      className="px-6 py-12 text-center text-gray-500"
                    >
                      No visitor records available.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="flex items-center justify-between border-t border-gray-200 px-5 py-4">
            <p className="text-sm text-gray-500">
              Page {currentPage} of {totalPages}
            </p>

            <div className="flex gap-2">
              <button
                disabled={currentPage === 1}
                onClick={() =>
                  setCurrentPage((page) => Math.max(1, page - 1))
                }
                className="rounded-lg border px-3 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40"
              >
                Previous
              </button>

              <button
                disabled={currentPage >= totalPages}
                onClick={() =>
                  setCurrentPage((page) =>
                    Math.min(totalPages, page + 1)
                  )
                }
                className="rounded-lg border px-3 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40"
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
