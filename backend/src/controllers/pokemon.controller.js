import * as pokemonService from "../services/pokemon.service.js";

/**
 * Lista de Pokémon con:
 * - paginación (page, limit)
 * - búsqueda por nombre (search)
 * - filtrado por tipos (types)
 * Endpoint: GET /api/pokemon?page=1&limit=20&search=pik&types=fire,water
 */
export async function getPokemonList(req, res, next) {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const search = req.query.search || "";
    const types = req.query.types ? req.query.types.split(",") : [];

    const { pokemons, total } = await pokemonService.fetchPokemonList(
      page,
      limit,
      search,
      types
    );

    res.json({ pokemons, total, page, limit });
  } catch (err) {
    next(err);
  }
}
