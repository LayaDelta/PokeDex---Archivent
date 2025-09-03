// src/Organisms/PokemonGrid/PokemonGrid.jsx
import PokemonCard from "../../Molecules/PokemonCard/PokemonCard";
import PokemonCardSkeleton from "../../Molecules/PokemonCard/PokemonCardSkeleton";

export default function PokemonGrid({ pokemons = [], loading = false }) {
  const totalColumns = 4;
  const itemsPerColumn = 5;

  // Crear 4 columnas vacías
  const columns = Array.from({ length: totalColumns }, () => []);

  // Distribuir los primeros 20 pokemons columna por columna
  for (let i = 0; i < totalColumns * itemsPerColumn; i++) {
    const columnIndex = i % totalColumns; // 0,1,2,3 repetidamente
    if (pokemons[i]) {
      columns[columnIndex].push(pokemons[i]);
    }
  }

  return (
    <div className="row">
      {columns.map((column, colIndex) => (
        <div key={colIndex} className="col-3 d-flex flex-column gap-3">
          {loading
            ? Array.from({ length: itemsPerColumn }).map((_, i) => (
                <PokemonCardSkeleton key={i} />
              ))
            : column.map((pokemon) => (
                <PokemonCard
                  key={pokemon.id}
                  id={pokemon.id}
                  name={pokemon.name}
                  image={pokemon.image}
                  types={pokemon.types}
                  weight={pokemon.weight}
                  height={pokemon.height}
                  onView={() => console.log("Ver más de", pokemon.name)}
                />
              ))}
        </div>
      ))}
    </div>
  );
}
