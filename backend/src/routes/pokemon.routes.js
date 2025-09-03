import { Router } from "express";
import { getPokemonList } from "../controllers/pokemon.controller.js";

const router = Router();

// GET /api/pokemon?page=1&limit=20
router.get("/", getPokemonList);

export default router;
