// src/Molecules/PokemonCard/PokemonCard.jsx
import Badge from "../../Atoms/Badge/Badge";
import Button from "../../Atoms/Button/Button";
import Card from "../../Atoms/Card/Card";
import Heading from "../../Atoms/Heading/Heading";
import Image from "../../Atoms/Image/Image";
import Text from "../../Atoms/Text/Text";
import styles from "./PokemonCard.module.css";
import PokemonCardSkeleton from "./PokemonCardSkeleton";

function PokemonCard({
  id,
  name,
  image,
  types = [],
  weight,
  height,
  variants = [],
  loading,
}) {
  if (loading) return <PokemonCardSkeleton />;

  const uniqueVariantTypes = [
    ...new Set(
      (variants || [])
        .filter((v) => Array.isArray(v.types) && v.types.length > 0)
        .flatMap((v) => v.types)
    ),
  ];

  return (
    <Card className={`${styles.pokemonCard} text-center position-relative d-flex flex-column`}>
  <div className="position-relative">
    <div className={styles.imgWrapper}>
      <Image src={image} alt={name} className={styles.pokemonImg} />
    </div>

    {uniqueVariantTypes.length > 0 && (
      <div
        className="position-absolute top-0 end-0 m-2  d-flex flex-wrap gap-1"
        style={{ maxWidth: "60px", zIndex: 10 }}
      >
        {uniqueVariantTypes.map((vt) => (
          <Badge
            key={vt}
            type={vt}
            text={vt}
            className={styles.overlayBadge}
          />
        ))}
      </div>
    )}
  </div>

  <Heading level={5} className="mt-3 fw-bold">
    #{id} {name}
  </Heading>

  <div className="d-flex justify-content-center gap-2 mb-2 flex-wrap">
    {types.map((type) => (
      <Badge key={type} type={type} text={type} />
    ))}
  </div>

  <Text className="text-muted mt-auto small">
    {weight} kg | {height} m
  </Text>

  <Button
    text="Ver más"
    className="btn btn-primary btn-sm mt-3 mx-auto"
    disabled
  />
</Card>
  );
}
export default PokemonCard;