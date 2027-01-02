export function getMatchDescription(match) {
  const { status, startTime } = match;

  switch (status) {
    case "scheduled": {
      const matchTime = new Date(startTime).getTime();

      if (Number.isFinite(matchTime) && matchTime <= Date.now()) {
        return "Awaiting match update";
      }

      return "Match yet to begin";
    }

    case "live":
      return "Match in progress";

    case "finished":
      return "Match completed";

    default:
      return "Match information unavailable";
  }
}