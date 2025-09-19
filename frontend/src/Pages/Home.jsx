import { useEffect, useState } from "react";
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

  // Hook que ahora devuelve totalPages y error
  const { data: pokemons, loading, totalPages, error } = usePokemon(
    currentPage,
    20,
    search,
    selectedTypes
  );

  // Sincronizar URL cuando cambia la página y no hay filtros ni búsqueda
  useEffect(() => {
    if (!search && selectedTypes.length === 0) {
      navigate(`/page/${currentPage}`, { replace: true });
    }
  }, [currentPage, search, selectedTypes, navigate]);

  // Manejo de paginación
  const handlePrev = () => setCurrentPage((prev) => Math.max(prev - 1, 1));
  const handleNext = () => setCurrentPage((prev) => Math.min(prev + 1, totalPages));

  // Manejo de búsqueda
  const handleSearch = (term) => {
    setSearch(term);
    setCurrentPage(1); // reinicia la página al buscar
    if (!term) navigate(`/page/1`);
  };

  // Manejo de selección de tipos
  const handleTypeChange = (type, checked) => {
    setSelectedTypes((prev) =>
      checked ? [...prev, type] : prev.filter((t) => t !== type)
    );
    setCurrentPage(1); // reinicia la página al filtrar
  };

  const applyFilters = () => setCurrentPage(1);

  return (
    <>
      {/* Mostrar mensaje de error si existe */}
      {error && (
        <div className="alert alert-danger text-center">
          Ocurrió un error al cargar los Pokémon: {error}
        </div>
      )}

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
    </>
  );
}
