import { Router } from "express";
import { getPokemonList } from "../controllers/pokemon.controller.js";

const router = Router();

// Lista paginada → /api/pokemon?page=1&limit=20
router.get("/", getPokemonList);


export default router;
