import { useCallback, useEffect, useMemo, useState } from "react";

/**
 * Hook para obtener Pokémon con:
 * - paginación
 * - búsqueda por nombre
 * - filtrado por tipos
 * - variantes (megaevoluciones, formas regionales, gmax, etc.)
 */
export default function usePokemon(page = 1, limit = 20, search = "", types = []) {
  const [data, setData] = useState([]);
  const [total, setTotal] = useState(0); // total de Pokémon filtrados
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const params = useMemo(() => {
    const query = new URLSearchParams({ page, limit });
    if (search) query.append("search", search);
    if (types.length > 0) query.append("types", types.join(","));
    return query.toString();
  }, [page, limit, search, types]);

  const fetchPokemon = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`http://localhost:4000/api/pokemon?${params}`);
      if (!res.ok) throw new Error("Error fetching Pokémon");

      const json = await res.json();

      /**
       * json.pokemons ya trae cada Pokémon con sus variantes en `variants`
       */
      setData(json.pokemons);
      setTotal(json.total);
    } catch (err) {
      console.error(err);
      setError(err.message);
      setData([]);
      setTotal(0);
    } finally {
      setLoading(false);
    }
  }, [params]);

  useEffect(() => {
    fetchPokemon();
  }, [fetchPokemon]);

  // calcular total de páginas
  const totalPages = useMemo(() => Math.ceil(total / limit), [total, limit]);

  return { data, total, totalPages, loading, error };
}
