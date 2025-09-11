// src/Hooks/useHomePage.js
import { useNavigate, useParams } from "react-router-dom";
import usePokemon from "./usePokemon";

export default function useHomePage(itemsPerPage = 20) {
  const { page } = useParams();
  const navigate = useNavigate();

  // Página actual, mínima 1
  const currentPage = Math.max(1, parseInt(page, 10) || 1);

  // Llamada al hook que obtiene los pokemons
  const { data: pokemons, loading } = usePokemon(currentPage, itemsPerPage);

  // Funciones de navegación
  const onPrev = () => {
    if (currentPage > 1) navigate(`/page/${currentPage - 1}`);
  };

  const onNext = () => {
    navigate(`/page/${currentPage + 1}`);
  };

  return {
    pokemons,
    loading,
    currentPage,
    onPrev,
    onNext,
  };
}
