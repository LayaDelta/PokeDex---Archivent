// src/hooks/usePokemon.js
import { useEffect, useState } from "react";

export default function usePokemon(page = 1, limit = 20) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchPokemon() {
      setLoading(true);
      try {
        const res = await fetch(`http://localhost:4000/api/pokemon?page=${page}&limit=${limit}`);
        if (!res.ok) throw new Error("Error fetching Pokémon");
        const json = await res.json();
        console.log("👉 Datos recibidos del backend:", json);
        setData(json);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    fetchPokemon();
  }, [page, limit]);

  return { data, loading };
}
