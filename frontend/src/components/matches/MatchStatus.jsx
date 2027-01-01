function MatchStatus({ status }) {

  const statusConfig = {
    live: {
      label: "LIVE",
      style: "bg-red-50 text-live",
      dot: "bg-live",
    },

    scheduled: {
      label: "UPCOMING",
      style: "bg-blue-50 text-blue-700",
      dot: "bg-blue-600",
    },

    finished: {
      label: "FINISHED",
      style: "bg-gray-100 text-gray-600",
      dot: "bg-gray-500",
    },
  };

  const currentStatus = statusConfig[status];

  if (!currentStatus) return null;

  return (
    <span
      className={`inline-flex items-center gap-1.5
                  rounded-full px-3 py-1 text-xs
                  font-bold ${currentStatus.style}`}
    >
      <span
        className={`h-2 w-2 rounded-full
                    ${currentStatus.dot}
                    ${status === "live"
                      ? "animate-pulse"
                      : ""
                    }`}
      />

      {currentStatus.label}

    </span>
  );
}

export default MatchStatus;