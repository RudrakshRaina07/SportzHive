import api from "./api";

export async function getMatches() {
  const response = await api.get("/matches");

  return response.data.data;
}