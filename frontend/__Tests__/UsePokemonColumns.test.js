// src/Hooks/__tests__/usePokemonColumns.test.js
import usePokemonColumns from "../src/Hooks/usePokemonColumns";

describe("usePokemonColumns", () => {
  const mockPokemons = Array.from({ length: 12 }, (_, i) => ({
    id: i + 1,
    name: `Pokemon${i + 1}`,
  }));

  test("distribuye pokemons en columnas correctamente con default (4 columnas, 5 items)", () => {
    const columns = usePokemonColumns(mockPokemons);

    expect(columns.length).toBe(4); // 4 columnas

    // Cada columna debería tener como máximo 5 items (total 4*5 = 20)
    const totalItems = columns.reduce((sum, col) => sum + col.length, 0);
    expect(totalItems).toBe(mockPokemons.length); // Solo 12 pokemons distribuidos

    // Verificar que los primeros pokemons están en la columna correcta
    expect(columns[0][0].name).toBe("Pokemon1");
    expect(columns[1][0].name).toBe("Pokemon2");
    expect(columns[2][0].name).toBe("Pokemon3");
    expect(columns[3][0].name).toBe("Pokemon4");
    expect(columns[0][1].name).toBe("Pokemon5"); // Segunda fila primera columna
  });

  test("limita la distribución a totalColumns * itemsPerColumn", () => {
    // 4 columnas, 3 items por columna = máximo 12 items
    const extraPokemons = Array.from({ length: 20 }, (_, i) => ({
      id: i + 1,
      name: `Poke${i + 1}`,
    }));

    const columns = usePokemonColumns(extraPokemons, 4, 3);

    expect(columns.length).toBe(4);

    // Total de items distribuidos = 4*3=12
    const totalItems = columns.reduce((sum, col) => sum + col.length, 0);
    expect(totalItems).toBe(12);

    // Primer item de cada columna
    expect(columns[0][0].name).toBe("Poke1");
    expect(columns[1][0].name).toBe("Poke2");
    expect(columns[2][0].name).toBe("Poke3");
    expect(columns[3][0].name).toBe("Poke4");
  });

  test("devuelve columnas vacías si no hay pokemons", () => {
    const columns = usePokemonColumns([]);
    expect(columns.length).toBe(4);
    columns.forEach((col) => expect(col).toEqual([]));
  });
});
