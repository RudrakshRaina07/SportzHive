import { Heart, ChevronRight } from "lucide-react";
import { useState } from "react";
import MatchStatus from "./MatchStatus";
import TeamIcon from "../common/TeamIcon";

function MatchCard({ match }) {

  const [isFavourite, setIsFavourite] = useState(false);

  return (
    <article
        className="bg-card border border-border
             rounded-2xl p-5 shadow-sm
             flex flex-col h-full
             hover:shadow-md hover:-translate-y-1
             transition-all duration-300"
    >

      {/* Card Header */}

      <div className="flex items-center justify-between mb-5">

        <div>
          <p className="text-xs font-semibold uppercase
                        tracking-wide text-muted">
            {match.sport}
          </p>

          <h3 className="text-sm font-bold text-foreground mt-1">
            {match.league}
          </h3>
        </div>

        <button
          type="button"
          onClick={() => setIsFavourite(!isFavourite)}
          aria-label="Toggle favourite"
          aria-pressed={isFavourite}
          className="p-2 rounded-full hover:bg-background
                     transition-colors"
        >
          <Heart
            size={20}
            className={
              isFavourite
                ? "fill-red-500 text-red-500"
                : "text-muted"
            }
          />
        </button>

      </div>

      {/* Match Status */}

      <div className="flex items-center justify-between mb-5">

        <MatchStatus status={match.status} />

        <span className="text-xs font-medium text-muted">
          {match.time}
        </span>

      </div>

      {/* Home Team */}

      <div className="flex items-center justify-between mb-4">

        <div className="flex items-center gap-3">

        <TeamIcon
        flag={match.homeFlag}
        icon={match.homeIcon}
        logo={match.homeLogo}
        name={match.homeTeam}
        />

          <h2 className="font-semibold text-foreground">
            {match.homeTeam}
          </h2>

        </div>

        <span className="text-xl font-bold text-foreground
                         tabular-nums">
          {match.homeScore ?? "-"}
        </span>

      </div>

      {/* Away Team */}

      <div className="flex items-center justify-between mb-5">

        <div className="flex items-center gap-3">

        <TeamIcon
        flag={match.awayFlag}
        icon={match.awayIcon}
        logo={match.awayLogo}
        name={match.awayTeam}
        />

          <h2 className="font-semibold text-foreground">
            {match.awayTeam}
          </h2>

        </div>

        <span className="text-xl font-bold text-foreground
                         tabular-nums">
          {match.awayScore ?? "-"}
        </span>

      </div>

      {/* Match Description */}

      <p className="text-sm text-primary font-medium mb-4">
        {match.description}
      </p>

      {/* Card Footer */}

      <div className="border-t border-border pt-4 mt-auto">

        <button
          type="button"
          className="flex items-center justify-center
                     gap-2 w-full py-2.5 rounded-xl
                     bg-background text-primary
                     hover:bg-primary hover:text-white
                     font-semibold text-sm
                     transition-colors duration-200"
        >
          View Match

          <ChevronRight size={17} />

        </button>

      </div>

    </article>
  );
}

export default MatchCard;