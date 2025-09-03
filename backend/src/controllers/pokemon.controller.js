import * as pokemonService from "../services/pokemon.service.js";

export async function getPokemonList(req, res, next) {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;

    const pokemons = await pokemonService.fetchPokemonList(page, limit);
    res.json(pokemons);
  } catch (err) {
    next(err);
  }
}
