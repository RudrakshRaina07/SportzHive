export function formatMatchTime(startTime) {
  if (!startTime) return "Time TBD";

  const date = new Date(startTime);

  if (Number.isNaN(date.getTime())) {
    return "Time TBD";
  }

  return date.toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}