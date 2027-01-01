import { sports } from "../../data/sports";
import { useSports } from "../../context/SportsContext";

function SportsFilter() {

  const { selectedSport, setSelectedSport } = useSports();

  return (
    <div className="mt-8 bg-card border border-border
                    rounded-2xl shadow-sm p-3">

      <div
        className="flex items-center gap-2 overflow-x-auto
           no-scrollbar scroll-smooth py-1
           lg:flex-wrap lg:justify-between"

        role="group"
        aria-label="Filter matches by sport"
      >

        {sports.map((sport) => (

          <button
            key={sport.id}
            type="button"
            onClick={() => setSelectedSport(sport.id)}
            aria-pressed={selectedSport === sport.id}
            className={`flex items-center justify-center gap-2
                        px-3 py-2.5 rounded-xl whitespace-nowrap
                        font-semibold text-sm shrink-0
                        transition-all duration-200 active:scale-95
                        ${
                          selectedSport === sport.id
                            ? "bg-primary text-white shadow-sm"
                            : "text-foreground hover:bg-background"
                        }`}
          >
            <span className="text-xl" aria-hidden="true">
              {sport.icon}
            </span>

            <span>{sport.name}</span>

          </button>

        ))}

      </div>

    </div>
  );
}

export default SportsFilter;