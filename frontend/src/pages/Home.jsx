import SportsFilter from "../components/matches/SportsFilter";
import MatchList from "../components/matches/MatchList";

function Home() {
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

      <MatchList />

    </main>
  );
}

export default Home;