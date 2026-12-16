export const getTodayUtcRange = () => {
  const now = new Date();

  const start = new Date();
  start.setUTCHours(0, 0, 0, 0);

  return {
    fromUtc: Math.floor(start.getTime() / 1000),
    toUtc: Math.floor(now.getTime() / 1000),
  };
};

export const formatDwellTime = (minutes) => {
  if (minutes == null) return "--";

  if (minutes < 60) {
    return `${Math.round(minutes)} min`;
  }

  const hours = Math.floor(minutes / 60);
  const remainingMinutes = Math.round(minutes % 60);

  return `${hours}h ${remainingMinutes}m`;
};
    