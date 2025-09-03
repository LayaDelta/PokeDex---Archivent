import Card from "../../Atoms/Card/Card";
import "./PokemonCard.module.css";

function Skeleton({ className }) {
  return <div className={`bg-secondary rounded ${className}`} />; // Puedes agregar animate-pulse si lo deseas
}

export default function PokemonCardSkeleton() {
  return (
    <Card className="pokemon-card text-center p-3">
      {/* Imagen */}
      <Skeleton className="mx-auto mb-3" style={{ width: "8rem", height: "8rem", borderRadius: "50%" }} />

      {/* Nombre y número */}
      <Skeleton className="mx-auto mb-2" style={{ width: "6rem", height: "1.5rem", borderRadius: "0.25rem" }} />

      {/* Tipos */}
      <div className="d-flex justify-content-center gap-2 mb-2">
        <Skeleton style={{ width: "3rem", height: "1.5rem", borderRadius: "50%" }} />
        <Skeleton style={{ width: "3rem", height: "1.5rem", borderRadius: "50%" }} />
      </div>

      {/* Peso y altura */}
      <Skeleton className="mx-auto mb-2" style={{ width: "8rem", height: "1rem", borderRadius: "0.25rem" }} />

      {/* Botón */}
      <Skeleton className="mx-auto" style={{ width: "5rem", height: "2rem", borderRadius: "0.25rem" }} />
    </Card>
  );
}
