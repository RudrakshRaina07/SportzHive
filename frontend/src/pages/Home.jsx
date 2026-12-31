import SportsFilter from "../components/matches/SportsFilter";
import { useSports } from "../context/SportsContext";

function Home() {

  const { selectedSport } = useSports();

  return (
    <main className="max-w-7xl mx-auto px-5 lg:px-8 py-8">

      <h1 className="text-3xl font-bold tracking-tight
                     text-foreground">
        Match Centre
      </h1>

      <p className="text-muted mt-2">
        Every Sport. Every Score. Live.
      </p>

      <SportsFilter />

      <p className="mt-6 text-muted">
        Selected Sport: {selectedSport}
      </p>

    </main>
  );
}

export default Home;