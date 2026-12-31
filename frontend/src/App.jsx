import { Routes, Route } from "react-router-dom";

import Navbar from "./components/layout/Navbar";
import Home from "./pages/Home";

function App() {
  return (
<div className="min-h-screen bg-background text-foreground">

      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/live"
          element={<h1 className="p-8">Live Matches</h1>}
        />

        <Route
          path="/upcoming"
          element={<h1 className="p-8">Upcoming Matches</h1>}
        />

        <Route
          path="/results"
          element={<h1 className="p-8">Results</h1>}
        />

        <Route
          path="/favourites"
          element={<h1 className="p-8">Favourites</h1>}
        />
      </Routes>

    </div>
  );
}

export default App;