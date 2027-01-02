import { teams } from "../data/teams.js";

export function getTeamInfo(teamName) {
  const key = teamName?.trim().toLowerCase();

  return teams[key] ?? {};
}