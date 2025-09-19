// src/services/pokemon.service.js
import fetch from "node-fetch";

const BASE_URL = "https://pokeapi.co/api/v2";
let allPokemonsCache = null;
let allPokemonsDetailedCache = [];
let loadingChunks = false;

/**
 * Procesa en chunks para no saturar fetch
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
 * Obtiene Pokémon con variantes
 */
async function fetchPokemonWithVariants(p) {
  try {
    const pokeRes = await fetch(p.url);
    if (!pokeRes.ok) throw new Error(`Error fetching ${p.name}`);
    const pokeData = await pokeRes.json();

    const speciesRes = await fetch(pokeData.species.url);
    if (!speciesRes.ok) throw new Error(`Error fetching species for ${p.name}`);
    const speciesData = await speciesRes.json();

    const variants = await Promise.all(
      speciesData.varieties.map(async v => {
        if (v.is_default) return null;
        try {
          const variantRes = await fetch(`${BASE_URL}/pokemon/${v.pokemon.name}`);
          if (!variantRes.ok) throw new Error(`Error fetching variant ${v.pokemon.name}`);
          const variantData = await variantRes.json();

          return {
            id: pokeData.id,
            name: variantData.name,
            image: variantData.sprites.other["official-artwork"].front_default,
            types: variantData.types.map(t => t.type.name.toLowerCase()),
            weight: variantData.weight,
            height: variantData.height,
            isVariant: true,
            parentName: pokeData.name,
            variantName: variantData.name !== pokeData.name ? variantData.name : null,
          };
        } catch (err) {
          console.error("Error fetching variant:", v.pokemon.name, err.message);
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
      variants: variants.filter(Boolean),
    };
  } catch (err) {
    console.error("Error fetching Pokémon:", p.name, err.message);
    return null;
  }
}

/**
 * Inicializa cache progresiva
 * onChunkLoaded -> callback opcional que se ejecuta para cada chunk cargado
 */
export async function initializeDetailedCacheProgressive(onChunkLoaded) {
  if (!allPokemonsCache) {
    const res = await fetch(`${BASE_URL}/pokemon?limit=1025`);
    if (!res.ok) throw new Error("Error obteniendo lista de Pokémon");
    const data = await res.json();
    allPokemonsCache = data.results;
  }

  if (allPokemonsDetailedCache.length > 0) {
    return allPokemonsDetailedCache;
  }

  loadingChunks = true;

  const chunkCount = 10; // Dividimos en 10 chunks
  const chunkSize = Math.ceil(allPokemonsCache.length / chunkCount);

  // 1️⃣ Primer chunk bloqueante
  const firstChunk = allPokemonsCache.slice(0, chunkSize);
  const detailedFirst = await mapLimit(firstChunk, 20, fetchPokemonWithVariants);
  allPokemonsDetailedCache.push(...detailedFirst.filter(Boolean));

  // ⚡ Mostrar inmediatamente el primer chunk
  if (onChunkLoaded) onChunkLoaded(detailedFirst.filter(Boolean), 1);

  // 2️⃣ Resto de chunks en segundo plano
  (async () => {
    for (let i = 1; i < chunkCount; i++) {
      const chunk = allPokemonsCache.slice(i * chunkSize, (i + 1) * chunkSize);
      const detailedChunk = await mapLimit(chunk, 20, fetchPokemonWithVariants);
      allPokemonsDetailedCache.push(...detailedChunk.filter(Boolean));

      if (onChunkLoaded) onChunkLoaded(detailedChunk.filter(Boolean), i + 1);
      console.log(`✅ Chunk ${i + 1}/${chunkCount} cargado`);
    }
    loadingChunks = false;
    console.log("✅ Todos los Pokémon cargados en cache!");
  })();

  return allPokemonsDetailedCache;
}

/**
 * Lista de Pokémon con filtrado y paginación
 */
export async function fetchPokemonList(page = 1, limit = 20, search = "", types = [], onChunkLoaded = null) {
  const allDetailed = await initializeDetailedCacheProgressive(onChunkLoaded);

  let filtered = allDetailed;

  // 🔎 Búsqueda por nombre
  if (search) {
    filtered = filtered.filter(p => p.name.toLowerCase().startsWith(search.toLowerCase()));
  }

  // 🎯 Filtrado por tipos (inteligente con variantes)
  if (types.length > 0) {
    const typesLower = types.map(t => t.toLowerCase());
    const newFiltered = [];

    filtered.forEach(p => {
      const baseHasTypes = typesLower.every(t => p.types.includes(t));
      const matchingVariants = p.variants?.filter(v =>
        typesLower.every(t => v.types.includes(t))
      );

      if (baseHasTypes) newFiltered.push(p);
      else if (matchingVariants && matchingVariants.length > 0) newFiltered.push(...matchingVariants);
    });

    filtered = newFiltered;
  }

  // 📄 Paginación
  const total = filtered.length;
  const offset = (page - 1) * limit;
  const paginated = filtered.slice(offset, offset + limit);

  return { pokemons: paginated, total };
}
