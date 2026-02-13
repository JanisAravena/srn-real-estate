import { Spaceship } from "../types/spaceship";

export function filterSpaceships(data: Spaceship[], faction: string) {
  if (!faction || faction === "All") return data;
  return data.filter((s) => s.faction === faction);
}
