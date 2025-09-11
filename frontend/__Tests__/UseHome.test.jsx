// src/Hooks/__tests__/useHomePage.test.js
import { act, renderHook } from "@testing-library/react";
import { useNavigate, useParams } from "react-router-dom";
import useHomePage from "../src/Hooks/UseHome"; // ruta original
import usePokemon from "../src/Hooks/usePokemon"; // ruta original

// Mock de dependencias
jest.mock("../src/Hooks/usePokemon");
jest.mock("react-router-dom", () => ({
  useNavigate: jest.fn(),
  useParams: jest.fn(),
}));

describe("useHomePage hook", () => {
  const mockNavigate = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    useNavigate.mockReturnValue(mockNavigate);
  });

  test("debe retornar página mínima 1 si no hay params", () => {
    useParams.mockReturnValue({}); // sin page
    usePokemon.mockReturnValue({ data: [], loading: true });

    const { result } = renderHook(() => useHomePage());

    expect(result.current.currentPage).toBe(1);
    expect(result.current.pokemons).toEqual([]);
    expect(result.current.loading).toBe(true);
  });

  test("debe convertir page string a número correctamente", () => {
    useParams.mockReturnValue({ page: "3" });
    usePokemon.mockReturnValue({ data: ["Pikachu"], loading: false });

    const { result } = renderHook(() => useHomePage());

    expect(result.current.currentPage).toBe(3);
    expect(result.current.pokemons).toEqual(["Pikachu"]);
    expect(result.current.loading).toBe(false);
  });

  test("onPrev navega a la página anterior si currentPage > 1", () => {
    useParams.mockReturnValue({ page: "2" });
    usePokemon.mockReturnValue({ data: [], loading: false });

    const { result } = renderHook(() => useHomePage());

    act(() => {
      result.current.onPrev();
    });

    expect(mockNavigate).toHaveBeenCalledWith("/page/1");
  });

  test("onPrev no navega si currentPage = 1", () => {
    useParams.mockReturnValue({ page: "1" });
    usePokemon.mockReturnValue({ data: [], loading: false });

    const { result } = renderHook(() => useHomePage());

    act(() => {
      result.current.onPrev();
    });

    expect(mockNavigate).not.toHaveBeenCalled();
  });

  test("onNext navega a la página siguiente", () => {
    useParams.mockReturnValue({ page: "5" });
    usePokemon.mockReturnValue({ data: [], loading: false });

    const { result } = renderHook(() => useHomePage());

    act(() => {
      result.current.onNext();
    });

    expect(mockNavigate).toHaveBeenCalledWith("/page/6");
  });
});
