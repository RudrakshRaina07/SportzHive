import { Heart, ChevronRight } from "lucide-react";
import { useState } from "react";
import MatchStatus from "./MatchStatus";
import TeamIcon from "../common/TeamIcon";
import { formatMatchTime } from "../../utils/formatMatchTime";
import { getTeamInfo } from "../../utils/getTeamInfo";
import { getMatchDescription } from "../../utils/getMatchDescription";
import { CalendarDays } from "lucide-react";
import { getSportIcon } from "../../utils/getSportIcon";

function MatchCard({ match }) {

  const [isFavourite, setIsFavourite] = useState(false);
  const isScheduled = match.status === "scheduled";

  const homeTeamInfo = getTeamInfo(match.homeTeam);
  const awayTeamInfo = getTeamInfo(match.awayTeam);

  return (
    <article
      className="bg-card border border-border rounded-2xl
                p-5 shadow-sm flex flex-col h-full
                hover:shadow-lg hover:-translate-y-1
                hover:border-primary/40
                transition-all duration-300"
    >
      {/* Card Header */}

      <div className="flex items-center justify-between mb-4">

        <div className="flex items-center gap-2">

          <span className="text-xl">
            {getSportIcon(match.sport)}
          </span>

          <span className="text-sm font-bold uppercase
                          tracking-wide text-muted">
            {match.sport}
          </span>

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

      {/* Status and Date */}

      <div className="flex items-center justify-between
                      flex-wrap gap-2 mb-5">

        <MatchStatus status={match.status} />

        <div className="flex items-center gap-1.5
                        text-xs font-medium text-muted">

          <CalendarDays size={14} />

          {formatMatchTime(match.startTime)}

        </div>

      </div>

      {/* Home Team */}

      <div className="flex items-center justify-between gap-3 mb-4">

        <div className="flex items-center gap-3 min-w-0">

          <TeamIcon
            flag={homeTeamInfo.flag}
            logo={homeTeamInfo.logo}
            name={match.homeTeam}
          />

          <h3 className="text-base font-bold text-foreground
                        break-words min-w-0">
            {match.homeTeam}
          </h3>

        </div>

        <span className="text-xl font-bold text-foreground
                        tabular-nums shrink-0">
          {isScheduled ? "—" : (match.homeScore ?? "—")}
        </span>

      </div>

      {/* Away Team */}

      <div className="flex items-center justify-between gap-3 mb-5">

        <div className="flex items-center gap-3 min-w-0">

          <TeamIcon
            flag={awayTeamInfo.flag}
            logo={awayTeamInfo.logo}
            name={match.awayTeam}
          />

          <h3 className="text-base font-bold text-foreground
                        break-words min-w-0">
            {match.awayTeam}
          </h3>

        </div>

        <span className="text-xl font-bold text-foreground
                        tabular-nums shrink-0">
          {isScheduled ? "—" : (match.awayScore ?? "—")}
        </span>

      </div>

      {/* Match Description */}

      <div className="bg-secondary/20 rounded-xl
                      px-3 py-2.5 mb-4 mt-auto">

        <p className="text-sm text-foreground font-medium
                      text-center">
          {getMatchDescription(match)}
        </p>

      </div>

      {/* Card Footer */}

      <div className="border-t border-border pt-4">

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