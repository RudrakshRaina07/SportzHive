import { sports } from "../data/sports";

export function getSportIcon(sportName) {
  const sport = sports.find(
    (item) =>
      item.id === sportName?.toLowerCase().replace(/\s+/g, "")
  );

  return sport?.icon ?? "🏆";
}