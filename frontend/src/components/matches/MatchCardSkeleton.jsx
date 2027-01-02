function MatchCardSkeleton() {
  return (
    <article
      aria-hidden="true"
      className="bg-card border border-border rounded-2xl
                 p-5 shadow-sm flex flex-col h-full
                 animate-pulse"
    >
      {/* Card Header */}
      <div className="flex items-center justify-between mb-4">

        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-muted/20 rounded-md" />
          <div className="w-20 h-4 bg-muted/20 rounded-md" />
        </div>

        <div className="w-5 h-5 bg-muted/20 rounded-full" />

      </div>

      {/* Status and Date */}
      <div className="flex items-center justify-between
                      gap-2 mb-5">

        <div className="w-24 h-6 bg-secondary/30 rounded-full" />

        <div className="w-32 h-4 bg-muted/20 rounded-md" />

      </div>

      {/* Home Team */}
      <div className="flex items-center justify-between mb-4">

        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-muted/20 rounded-md" />
          <div className="w-24 h-4 bg-muted/20 rounded-md" />
        </div>

        <div className="w-6 h-5 bg-muted/20 rounded-md" />

      </div>

      {/* Away Team */}
      <div className="flex items-center justify-between mb-5">

        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-muted/20 rounded-md" />
          <div className="w-24 h-4 bg-muted/20 rounded-md" />
        </div>

        <div className="w-6 h-5 bg-muted/20 rounded-md" />

      </div>

      {/* Match Description */}
      <div className="w-full h-10 bg-secondary/20
                      rounded-xl mb-4 mt-auto" />

      {/* Card Footer */}
      <div className="border-t border-border pt-4">

        <div className="w-full h-10 bg-primary/10 rounded-xl" />

      </div>

    </article>
  );
}

export default MatchCardSkeleton;