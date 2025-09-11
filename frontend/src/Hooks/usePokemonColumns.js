// src/Hooks/usePokemonColumns.js
export default function usePokemonColumns(pokemons = [], totalColumns = 4, itemsPerColumn = 5) {
  // Crear columnas vacías
  const columns = Array.from({ length: totalColumns }, () => []);

  // Distribuir los primeros totalColumns * itemsPerColumn pokemons
  for (let i = 0; i < totalColumns * itemsPerColumn; i++) {
    const columnIndex = i % totalColumns; // 0,1,2,3 repetidamente
    if (pokemons[i]) {
      columns[columnIndex].push(pokemons[i]);
    }
  }

  return columns;
}
