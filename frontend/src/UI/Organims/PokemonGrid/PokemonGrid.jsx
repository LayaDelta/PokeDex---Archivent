// src/Organisms/PokemonGrid/PokemonGrid.jsx
import PokemonCard from "../../Molecules/PokemonCard/PokemonCard";
import PokemonCardSkeleton from "../../Molecules/PokemonCard/PokemonCardSkeleton";
import styles from "./PokemonGrid.module.css";

export default function PokemonGrid({ pokemons = [], loading = false }) {
  const totalColumns = 4;

  const columns = Array.from({ length: totalColumns }, () => []);
  pokemons.forEach((p, index) => {
    columns[index % totalColumns].push(p);
  });

  return (
    <div className={`row ${styles.pokemonGrid}`}>
      {columns.map((column, colIndex) => (
        <div
          key={colIndex}
          className={`col-12 col-sm-6 col-lg-3 ${styles.column} ${styles.colCustom}`}
        >
          {loading
            ? Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className={styles.cardWrapper}>
                  <PokemonCardSkeleton />
                </div>
              ))
            : column.map((pokemon) => (
                <div
                  key={pokemon.id}
                  className={`${styles.cardWrapper} ${styles.fadeIn}`}
                >
                  <PokemonCard
                    id={pokemon.id}
                    name={pokemon.name}
                    image={pokemon.image}
                    types={pokemon.types}
                    weight={pokemon.weight}
                    height={pokemon.height}
                    variants={pokemon.variants}
                    onView={() =>
                      console.log(
                        "Ver más de",
                        pokemon.name,
                        "con variantes:",
                        pokemon.variants
                      )
                    }
                  />
                </div>
              ))}
        </div>
      ))}
    </div>
  );
}
