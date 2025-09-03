import cors from "cors";
import express from "express";
import config from "./src/config/index.js";
import errorHandler from "./src/middlewares/errorHandler.js";
import pokemonRoutes from "./src/routes/pokemon.routes.js";

const app = express();
app.use(cors({
  origin: "http://localhost:5173" // puerto donde corre React
}));
app.use(express.json());

// Rutas de la API
app.use("/api/pokemon", pokemonRoutes);

// Middleware de errores
app.use(errorHandler);

app.listen(config.PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${config.PORT}`);
});
