import { createContext, useContext, useState } from "react";

const SportsContext = createContext(null);

export function SportsProvider({ children }) {

  const [selectedSport, setSelectedSport] = useState("all");

  return (
    <SportsContext.Provider
      value={{
        selectedSport,
        setSelectedSport,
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