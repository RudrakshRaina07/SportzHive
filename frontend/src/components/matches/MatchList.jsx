import { Trophy } from "lucide-react";
import { useSports } from "../../context/SportsContext";
import MatchCard from "./MatchCard";
import MatchCardSkeleton from "./MatchCardSkeleton";
import ErrorState from "../common/ErrorState";
import EmptyState from "../common/EmptyState";

function MatchList() {

  const { selectedSport, matches, loading, error, fetchMatches } = useSports();

  if (matches.length === 0) {
    return (
      <div className="mt-8">
        <EmptyState
          title="No matches available"
          message="Check back later for upcoming matches."
        />
      </div>
    );
  }

  if (loading) {
    return (
      <section className="mt-8">

        <p role="status" className="sr-only">
          Loading matches...
        </p>

        <div
          className="grid grid-cols-1 md:grid-cols-2
                    lg:grid-cols-3 gap-6"
          aria-busy="true"
        >
          {Array.from({ length: 6 }, (_, index) => (
            <MatchCardSkeleton key={index} />
          ))}
        </div>

      </section>
    );
  }

  if (error) {
    return (
      <div className="mt-8">
        <ErrorState
          title="Unable to load matches"
          message="We couldn't fetch the latest matches. Please try again in a moment."
          onRetry={fetchMatches}
        />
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

        <div className="mt-8">
          <EmptyState
            title="No matches found"
            message="Try selecting another sport or match status."
          />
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