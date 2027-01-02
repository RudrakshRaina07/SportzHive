import {
  createContext,
  useContext,
  useState,
  useEffect,
} from "react";

import { getMatches } from "../services/matchServices";

const SportsContext = createContext(null);

export function SportsProvider({ children }) {

  const [selectedSport, setSelectedSport] = useState("all");

  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {

    let ignore = false;

    async function fetchMatches() {
      try {
        setLoading(true);
        setError(null);

        const data = await getMatches();

        if (!ignore) {
          setMatches(data);
        }

      } catch (err) {
        if (!ignore) {
          setError(
            err.response?.data?.error ||
            "Failed to fetch matches"
          );
        }

      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    fetchMatches();

    return () => {
      ignore = true;
    };

  }, []);

  return (
    <SportsContext.Provider
      value={{
        selectedSport,
        setSelectedSport,
        matches,
        loading,
        error,
      }}
    >
      {children}
    </SportsContext.Provider>
  );
}

export function useSports() {

  const context = useContext(SportsContext);

  if (context === null) {
    throw new Error(
      "useSports must be used inside SportsProvider"
    );
  }

  return context;
}