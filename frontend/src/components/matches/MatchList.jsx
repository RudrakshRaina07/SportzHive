import { Trophy } from "lucide-react";
import { useSports } from "../../context/SportsContext";
import MatchCard from "./MatchCard";

function MatchList() {

  const { selectedSport, matches, loading, error } = useSports();

  if (loading) {
    return (
      <div className="mt-8 text-center text-muted">
        Loading matches...
      </div>
    );
  }

  if (error) {
    return (
      <div className="mt-8 text-center text-live">
        {error}
      </div>
    );
  }

  const filteredMatches =
    selectedSport === "all"
      ? matches
      : matches.filter(
          (match) => match.sport.toLowerCase() === selectedSport
        );

  return (
    <section className="mt-8">

      {/* Section Heading */}

      <div className="flex items-center gap-3 mb-5">

        <h2 className="text-2xl font-bold text-foreground">
          Matches
        </h2>

        <span className="bg-primary text-white text-xs
                         font-semibold px-3 py-1 rounded-full">
          {filteredMatches.length}
        </span>

      </div>

      {/* Empty State */}

      {filteredMatches.length === 0 ? (

        <div className="flex flex-col items-center
                        justify-center bg-card rounded-2xl
                        border border-border py-16 gap-3">

          <Trophy size={45} className="text-muted" />

          <h3 className="text-lg font-semibold text-foreground">
            No matches available
          </h3>

          <p className="text-sm text-muted">
            Try selecting another sport.
          </p>

        </div>

      ) : (

        /* Match Grid */

        <div className="grid grid-cols-1 md:grid-cols-2
                        lg:grid-cols-3 gap-6">

          {filteredMatches.map((match) => (

            <MatchCard
              key={match.id}
              match={match}
            />

          ))}

        </div>

      )}

    </section>
  );
}

export default MatchList;