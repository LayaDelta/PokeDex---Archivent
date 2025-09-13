// services/pokemon.service.js
import fetch from "node-fetch";

const BASE_URL = "https://pokeapi.co/api/v2";
let allPokemonsCache = null; // Cache global para búsqueda y filtrado

/**
 * Ejecuta promesas en lotes pequeños para no saturar la API
 */
async function mapLimit(arr, limit, fn) {
  const result = [];
  for (let i = 0; i < arr.length; i += limit) {
    const chunk = arr.slice(i, i + limit);
    const chunkResult = await Promise.all(chunk.map(fn));
    result.push(...chunkResult);
  }
  return result;
}

/**
 * Obtiene Pokémon con paginación, búsqueda por nombre y filtrado por tipos.
 * Además, agrupa formas alternativas y megaevoluciones junto al Pokémon base.
 */
export async function fetchPokemonList(page = 1, limit = 20, search = "", types = []) {
  // Si no hay cache, llenarla
  if (!allPokemonsCache) {
    const res = await fetch(`${BASE_URL}/pokemon?limit=2000`);
    if (!res.ok) throw new Error("Error obteniendo lista de Pokémon");
    const data = await res.json();

    // Traemos detalles en lotes para no saturar la API
    allPokemonsCache = await mapLimit(data.results, 10, async (p) => {
      try {
        const pokeRes = await fetch(p.url);
        if (!pokeRes.ok) throw new Error(`Error fetching ${p.name}`);
        const pokeData = await pokeRes.json();

        // Obtener formas alternativas a través de la especie
        const speciesRes = await fetch(pokeData.species.url);
        const speciesData = await speciesRes.json();

        const forms = await Promise.all(
          speciesData.varieties
            .filter(v => v.pokemon.name !== pokeData.name)
            .map(async (v) => {
              try {
                const altRes = await fetch(v.pokemon.url);
                const altData = await altRes.json();
                return {
                  id: pokeData.id, // mismo número que el Pokémon base
                  name: altData.name,
                  image: altData.sprites.other["official-artwork"].front_default,
                  types: altData.types.map(t => t.type.name.toLowerCase()),
                  weight: altData.weight,
                  height: altData.height,
                  isAlternative: true
                };
              } catch (err) {
                console.error("Error fetching alternative form:", v.pokemon.name, err.message);
                return null;
              }
            })
        );

        return {
          id: pokeData.id,
          name: pokeData.name,
          image: pokeData.sprites.other["official-artwork"].front_default,
          types: pokeData.types.map(t => t.type.name.toLowerCase()),
          weight: pokeData.weight,
          height: pokeData.height,
          forms: forms.filter(f => f !== null) // eliminar null
        };
      } catch (err) {
        console.error("Error fetching Pokémon:", p.name, err.message);
        return null; // ignoramos Pokémon con error
      }
    });

    // Filtrar nulls
    allPokemonsCache = allPokemonsCache.filter(p => p !== null);
  }

  // Filtrar por búsqueda
  let filtered = allPokemonsCache;
  if (search) {
    filtered = filtered.filter(p =>
      p.name.toLowerCase().startsWith(search.toLowerCase())
    );
  }

  // Filtrar por tipos
  if (types.length > 0) {
    const typesLower = types.map(t => t.toLowerCase());
    filtered = filtered.filter(p =>
      typesLower.every(t => p.types.includes(t))
    );
  }

  // Expandir formas alternativas justo después del Pokémon principal
  const expanded = [];
  filtered.forEach(p => {
    expanded.push(p);
    if (p.forms && p.forms.length > 0) {
      expanded.push(...p.forms);
    }
  });

  // Paginación sobre resultados expandidos
  const offset = (page - 1) * limit;
  const paginated = expanded.slice(offset, offset + limit);

  return {
    pokemons: paginated,
    total: expanded.length
  };
}
