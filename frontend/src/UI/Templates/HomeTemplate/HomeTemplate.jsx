// HomeTemplate.jsx
import SearchBar from "../../Molecules/SearchBar/SearchBar";
import PokemonGrid from "../../Organims/PokemonGrid/PokemonGrid";

export default function HomeTemplate({ pokemons, loading, onPrev, onNext }) {
  return (
    <div className="container my-4 gap-4 ">
      <SearchBar />
      <PokemonGrid pokemons={pokemons} loading={loading} />

      <div className="d-flex justify-content-center gap-3 mt-4">
        <button onClick={onPrev} className="btn btn-secondary">
          Anterior
        </button>
        <button onClick={onNext} className="btn btn-primary">
          Siguiente
        </button>
      </div>
    </div>
  );
}
