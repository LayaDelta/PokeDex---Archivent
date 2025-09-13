import SearchBar from "../../Molecules/SearchBar/SearchBar";
import FilterPanel from "../../Organims/FilterPanel/FilterPanel";
import PokemonGrid from "../../Organims/PokemonGrid/PokemonGrid";

export default function HomeTemplate({
  pokemons,
  loading,
  page = 1,
  totalPages = 1,
  onPrev,
  onNext,
  onSearch,
  types,
  selectedTypes,
  onTypeChange,
  onApply
}) {
  return (
    <div className="container my-4 gap-4">
      <SearchBar onSearch={onSearch} />
      
      <FilterPanel
        types={types}
        selectedTypes={selectedTypes}
        onTypeChange={onTypeChange}
        onApply={onApply}
      />

      <PokemonGrid pokemons={pokemons} loading={loading} />

      <div className="d-flex justify-content-center gap-3 mt-4">
        <button
          onClick={onPrev}
          className="btn btn-secondary"
          disabled={page <= 1 || loading}
        >
          Anterior
        </button>
        <button
          onClick={onNext}
          className="btn btn-primary"
          disabled={page >= totalPages || loading}
        >
          Siguiente
        </button>
      </div>
    </div>
  );
}
