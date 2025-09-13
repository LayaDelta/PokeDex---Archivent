// src/Molecules/PokemonCard/PokemonCard.jsx
import Badge from "../../Atoms/Badge/Badge";
import Button from "../../Atoms/Button/Button";
import Card from "../../Atoms/Card/Card";
import Heading from "../../Atoms/Heading/Heading";
import Image from "../../Atoms/Image/Image";
import Text from "../../Atoms/Text/Text";
import styles from "./PokemonCard.module.css"; // ✅ Importar como objeto
import PokemonCardSkeleton from "./PokemonCardSkeleton";

function PokemonCard({ id, name, image, types, weight, height, onView, loading }) {
  if (loading) {
    return <PokemonCardSkeleton />;
  }

  return (
    <Card className={`${styles.pokemonCard} text-center`}>
      {/* Imagen */}
      <Image src={image} alt={name} className={`${styles.pokemonImg} mx-auto`} />

      {/* Nombre y número */}
      <Heading level={5} className="mt-3">
        #{id} {name}
      </Heading>

      {/* Tipos */}
      <div className="d-flex justify-content-center gap-2 mb-2">
        {types.map((type, index) => (
          <Badge key={index} type={type} />
        ))}
      </div>

      {/* Peso y altura */}
      <Text className="text-muted">
        {weight} kg | {height} m
      </Text>

      {/* Botón */}
      <Button
        text="Ver más"
        className="btn btn-primary btn-sm mt-2"
        onClick={onView}
      />
    </Card>
  );
}

export default PokemonCard;
