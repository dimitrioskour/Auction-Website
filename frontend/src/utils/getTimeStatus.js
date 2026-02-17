function getTimeStatus(startDate, endDate) {
  const now = new Date();
  const start = new Date(startDate);
  const end = new Date(endDate);

  const formatDiff = (ms) => {
    const totalSeconds = Math.floor(ms / 1000);
    const days = Math.floor(totalSeconds / (60 * 60 * 24));
    const hours = Math.floor((totalSeconds % (60 * 60 * 24)) / (60 * 60));
    const minutes = Math.floor((totalSeconds % (60 * 60)) / 60);
    const seconds = totalSeconds % 60;

    let parts = [];
    if (days) parts.push(`${days}d`);
    if (hours) parts.push(`${hours}h`);
    if (minutes) parts.push(`${minutes}m`);
    if (seconds && days === 0) parts.push(`${seconds}s`);

    return parts.join(" ");
  };

  if (now < start) {
    const diff = start - now;
    return { label: `Starts in ${formatDiff(diff)}`, status: "upcoming" };
  }

  if (now >= start && now < end) {
    const diff = end - now;
    return { label: `${formatDiff(diff)} left`, status: "active", diff };
  }

  return { label: "Ended", status: "ended" };
}

export default getTimeStatus;
