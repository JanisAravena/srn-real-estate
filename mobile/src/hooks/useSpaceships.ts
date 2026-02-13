import { useEffect, useMemo, useState } from "react";
import { Spaceship } from "../types/spaceship";
import { getBaseUrl } from "../api/client";
import { filterSpaceships } from "../utils/filterSpaceships";

export function useSpaceships(selectedFaction: string) {
  const [data, setData] = useState<Spaceship[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function load() {
    try {
      setLoading(true);
      setError(null);

      const res = await fetch(`${getBaseUrl()}/spaceships`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);

      const json = (await res.json()) as Spaceship[];
      setData(json);
    } catch (e: any) {
      setError(e?.message ?? "Error desconocido");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  const factions = useMemo(() => {
    const unique = Array.from(new Set(data.map((s) => s.faction))).sort();
    return ["All", ...unique];
  }, [data]);

  const filtered = useMemo(() => filterSpaceships(data, selectedFaction), [data, selectedFaction]);

  return { data, filtered, factions, loading, error, reload: load };
}
