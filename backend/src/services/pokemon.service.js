import fetch from "node-fetch";

const BASE_URL = "https://pokeapi.co/api/v2";

export async function fetchPokemonList(page = 1, limit = 20) {
  const offset = (page - 1) * limit;

  const res = await fetch(`${BASE_URL}/pokemon?limit=${limit}&offset=${offset}`);
  const data = await res.json();

  // Obtener detalles de cada Pokémon
  const detailed = await Promise.all(
    data.results.map(async (p) => {
      const pokeRes = await fetch(p.url);
      const pokeData = await pokeRes.json();

      return {
        id: pokeData.id,
        name: pokeData.name,
        image: pokeData.sprites.other["official-artwork"].front_default,
        types: pokeData.types.map((t) => t.type.name),
        weight: pokeData.weight,
        height: pokeData.height
      };
    })
  );

  return detailed;
}
