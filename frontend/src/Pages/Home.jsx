import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import usePokemon from "../Hooks/usePokemon";
import HomeTemplate from "../UI/Templates/HomeTemplate/HomeTemplate";

const allTypes = [
  "fire","water","grass","electric","psychic","ice","dragon",
  "dark","fairy","normal","poison","fighting","ground","flying",
  "rock","bug","ghost","steel"
];

export default function Home() {
  const { page } = useParams();
  const navigate = useNavigate();

  const [currentPage, setCurrentPage] = useState(Number(page) || 1);
  const [search, setSearch] = useState("");
  const [selectedTypes, setSelectedTypes] = useState([]);

  // Hook que ahora devuelve totalPages
  const { data: pokemons, loading, totalPages } = usePokemon(
    currentPage,
    20,
    search,
    selectedTypes
  );

  // Manejo de paginación
  const handlePrev = () => {
    setCurrentPage((prev) => Math.max(prev - 1, 1));
    if (!search && selectedTypes.length === 0) {
      navigate(`/page/${Math.max(currentPage - 1, 1)}`);
    }
  };

  const handleNext = () => {
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));
    if (!search && selectedTypes.length === 0) {
      navigate(`/page/${Math.min(currentPage + 1, totalPages)}`);
    }
  };

  // Manejo de búsqueda
  const handleSearch = (term) => {
    setSearch(term);
    setCurrentPage(1); // reinicia la página al buscar
    if (!term) navigate(`/page/1`);
  };

  // Manejo de selección de tipos
  const handleTypeChange = (type, checked) => {
    if (checked) {
      setSelectedTypes((prev) => [...prev, type]);
    } else {
      setSelectedTypes((prev) => prev.filter((t) => t !== type));
    }
    setCurrentPage(1); // reinicia la página al filtrar
  };

  // Botón de aplicar filtros (solo fuerza el hook a refrescar)
  const applyFilters = () => {
    setCurrentPage(1);
  };

  return (
    <HomeTemplate
      pokemons={pokemons}
      loading={loading}
      page={currentPage}
      totalPages={totalPages}
      onPrev={handlePrev}
      onNext={handleNext}
      onSearch={handleSearch}
      types={allTypes}
      selectedTypes={selectedTypes}
      onTypeChange={handleTypeChange}
      onApply={applyFilters}
    />
  );
}
