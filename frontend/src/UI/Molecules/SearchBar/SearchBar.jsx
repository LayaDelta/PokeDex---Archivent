import useDebouncedInput from "../../../Hooks/useDebouncedInput";
import Heading from "../../Atoms/Heading/Heading";
import Input from "../../Atoms/Input/Input";
import style from "./SearchBar.module.css";

function SearchBar({ onSearch }) {
  const { value, onChange } = useDebouncedInput(onSearch, 300);

  return (
    <div className={`my-4 mb-4 ${style.src}`}>
      <Heading level={1} className="mb-3 text-start">
        Pokedex - Archivent
      </Heading>

      <div className="d-flex gap-3">
        <Input
          type="text"
          placeholder="Buscar Pokémon"
          value={value}
          onChange={onChange}
          className="flex-grow-1"
        />
      </div>
    </div>
  );
}

export default SearchBar;
