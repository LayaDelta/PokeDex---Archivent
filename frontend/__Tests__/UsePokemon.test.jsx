import { renderHook, waitFor } from "@testing-library/react";
import usePokemon from "../src/Hooks/usePokemon";

// Mock de fetch global
global.fetch = jest.fn();

// Mock de console.log y console.error para tests limpios
beforeAll(() => {
  jest.spyOn(console, "log").mockImplementation(() => {});
  jest.spyOn(console, "error").mockImplementation(() => {});
});

afterAll(() => {
  console.log.mockRestore();
  console.error.mockRestore();
});

describe("usePokemon hook", () => {
  beforeEach(() => {
    fetch.mockClear();
  });

  test("debe inicializar con loading=true y data vacía", async () => {
    const { result } = renderHook(() => usePokemon(1, 20));

    // Inicialmente loading=true y data vacía
    expect(result.current.loading).toBe(true);
    expect(result.current.data).toEqual([]);
  });

  test("debe obtener pokemons correctamente", async () => {
    const mockData = [{ name: "Pikachu" }, { name: "Charmander" }];

    // Mock de fetch exitoso
    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => mockData,
    });

    const { result } = renderHook(() => usePokemon(1, 20));

    // Espera a que loading sea false y data se actualice
    await waitFor(() => {
      expect(result.current.loading).toBe(false);
      expect(result.current.data).toEqual(mockData);
    });

    expect(fetch).toHaveBeenCalledWith(
      "http://localhost:4000/api/pokemon?page=1&limit=20"
    );
  });

  test("debe manejar error si fetch falla", async () => {
    // Mock de fetch con error
    fetch.mockResolvedValueOnce({
      ok: false,
      json: async () => [], // Siempre incluir json para evitar TypeError
    });

    const { result } = renderHook(() => usePokemon(1, 20));

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
      expect(result.current.data).toEqual([]); // data no cambia
    });
  });
});