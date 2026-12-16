import { useEffect } from "react";
import { useSiteStore } from "../store/siteStore";

function Overview() {
  const { sites, selectedSite, loading, error, fetchSites } = useSiteStore();

  useEffect(() => {
    fetchSites();
  }, [fetchSites]);

  if (loading) return <p>Loading sites...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Overview</h1>

      <select
        className="mt-4 rounded-lg border p-2"
        value={selectedSite?.siteId || ""}
        onChange={(e) => useSiteStore.getState().selectSite(e.target.value)}
      >
        {sites.map((site) => (
          <option key={site.siteId} value={site.siteId}>
            {site.name}
          </option>
        ))}
      </select>

      {selectedSite && (
        <div className="mt-4">
          <p>Site: {selectedSite.name}</p>
          <p>City: {selectedSite.city}</p>
          <p>Timezone: {selectedSite.timezone}</p>
        </div>
      )}
    </div>
  );
}

export default Overview;
