import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from "react";

import { getMatches } from "../services/matchServices";
import api from "../services/api";

const SportsContext = createContext(null);

export function SportsProvider({ children }) {

  const [selectedSport, setSelectedSport] = useState("all");

  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchMatches = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await api.get("/matches");

      setMatches(response.data.data);
    } catch (err) {
      console.error("Error fetching matches:", err);

      setError(
        err.response?.data?.message ||
        "Failed to fetch matches."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMatches();
  }, [fetchMatches]);

  return (
    <SportsContext.Provider
      value={{
        selectedSport,
        setSelectedSport,
        matches,
        loading,
        error,
        fetchMatches,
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