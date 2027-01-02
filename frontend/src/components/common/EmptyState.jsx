import { CalendarX2, RotateCcw } from "lucide-react";

function EmptyState({
  icon: Icon = CalendarX2,
  title = "No matches found",
  message = "There are no matches available at the moment.",
  actionLabel,
  onAction,
}) {
  return (
    <div
      className="flex flex-col items-center justify-center
                 text-center bg-card border border-border
                 rounded-2xl px-6 py-14 shadow-sm"
    >
      <div
        className="flex items-center justify-center
                   w-16 h-16 rounded-full bg-secondary/30 mb-5"
      >
        <Icon
          size={32}
          className="text-green-800"
          aria-hidden="true"
        />
      </div>

      <div role="status">
        <h2 className="text-xl font-bold mb-2">
          {title}
        </h2>

        <p className="text-muted text-sm max-w-md leading-relaxed">
          {message}
        </p>
      </div>

      {onAction && actionLabel && (
        <button
          type="button"
          onClick={onAction}
          className="flex items-center justify-center gap-2
                     mt-6 px-6 py-3 rounded-xl
                     bg-primary text-green-950
                     font-semibold text-sm
                     hover:brightness-95 active:scale-95
                     transition-all duration-200 cursor-pointer"
        >
          <RotateCcw size={18} aria-hidden="true" />
          {actionLabel}
        </button>
      )}
    </div>
  );
}

export default EmptyState;