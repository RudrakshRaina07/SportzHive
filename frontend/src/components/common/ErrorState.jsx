import { CircleAlert, RefreshCw } from "lucide-react";

function ErrorState({
  title = "Something went wrong",
  message = "Please try again later.",
  onRetry,
}) {
  return (
    <div
      className="flex flex-col items-center justify-center
                 text-center bg-card border border-border
                 rounded-2xl px-6 py-14 shadow-sm"
    >
      <div className="flex items-center justify-center
                      w-16 h-16 rounded-full bg-red-100 mb-5">
        <CircleAlert size={32} className="text-red-500" />
      </div>

      <div role="alert">
        <h2 className="text-xl font-bold mb-2">
          {title}
        </h2>

        <p className="text-muted text-sm max-w-md">
          {message}
        </p>
      </div>

      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="flex items-center gap-2 mt-6 px-6 py-3
                     rounded-xl bg-primary text-green-950
                     font-semibold text-sm hover:brightness-95
                     active:scale-95 transition-all cursor-pointer"
        >
          <RefreshCw size={18} />
          Try Again
        </button>
      )}
    </div>
  );
}

export default ErrorState;