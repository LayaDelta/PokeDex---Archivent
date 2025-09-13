import Card from "../../Atoms/Card/Card";
import styles from "./PokemonCard.module.css";

function Skeleton({ className, style }) {
  return <div className={`${styles.skeleton} ${className}`} style={style} />;
}

export default function PokemonCardSkeleton() {
  return (
    <Card className={`${styles.skeletonCard} text-center`}>
      {/* Imagen */}
      <Skeleton
        className={`${styles.skeletonCircle} mx-auto mb-3`}
        style={{ width: "8rem", height: "8rem" }}
      />

      {/* Nombre y número */}
      <Skeleton
        className={`${styles.skeletonText} mx-auto mb-2`}
        style={{ width: "6rem", height: "1.5rem" }}
      />

      {/* Tipos */}
      <div className="d-flex justify-content-center gap-2 mb-2">
        <Skeleton
          className={`${styles.skeletonCircle}`}
          style={{ width: "3rem", height: "1.5rem" }}
        />
        <Skeleton
          className={`${styles.skeletonCircle}`}
          style={{ width: "3rem", height: "1.5rem" }}
        />
      </div>

      {/* Peso y altura */}
      <Skeleton
        className={`${styles.skeletonText} mx-auto mb-2`}
        style={{ width: "8rem", height: "1rem" }}
      />

      {/* Botón */}
      <Skeleton
        className={`${styles.skeletonText} mx-auto`}
        style={{ width: "5rem", height: "2rem" }}
      />
    </Card>
  );
}
