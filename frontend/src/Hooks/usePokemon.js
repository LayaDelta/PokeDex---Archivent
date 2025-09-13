import { useEffect, useState } from "react";

/**
 * Hook para obtener Pokémon con:
 * - paginación
 * - búsqueda por nombre
 * - filtrado por tipos
 * - soporte para formas alternativas / megaevoluciones
 */
export default function usePokemon(page = 1, limit = 20, search = "", types = []) {
  const [data, setData] = useState([]);
  const [total, setTotal] = useState(0); // total de Pokémon filtrados
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchPokemon() {
      setLoading(true);
      try {
        const params = new URLSearchParams({ page, limit });
        if (search) params.append("search", search);
        if (types.length > 0) params.append("types", types.join(","));

        const res = await fetch(`http://localhost:4000/api/pokemon?${params.toString()}`);
        if (!res.ok) throw new Error("Error fetching Pokémon");

        const json = await res.json();

        /**
         * json.pokemons tiene ya los Pokémon con sus formas alternativas
         * Las formas están ordenadas justo después del Pokémon principal
         */
        setData(json.pokemons);
        setTotal(json.total);
      } catch (err) {
        console.error(err);
        setData([]);
        setTotal(0);
      } finally {
        setLoading(false);
      }
    }

    fetchPokemon();
  }, [page, limit, search, types]);

  // calcular total de páginas
  const totalPages = Math.ceil(total / limit);

  return { data, total, totalPages, loading };
}
