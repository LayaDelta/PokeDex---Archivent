import Button from "../../Atoms/Button/Button";
import Heading from "../../Atoms/Heading/Heading";
import Input from "./../../Atoms/Input/Input";
import style from "./SearchBar.module.css";

function SearchBar({ onSearch, inputProps, buttonProps }) {
  return (
    <div className={`my-4, mb-4 ${style.src}`}>
   
      <Heading level={1} className="mb-3 text-start">
        Pokedex - Archivent
      </Heading>

   
      <div className="d-flex gap-3">
        <Button
          text="Buscar"
          onClick={onSearch}
          className="me-2"
          {...buttonProps}
        />
        <Input
          type="text"
          placeholder="Buscar Pokémon"
          {...inputProps}
        />
      </div>
    </div>
  );
}

export default SearchBar;
