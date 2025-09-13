import styles from "./Badge.module.css";

const typeColors = {
  fire: "#EE8130",
  water: "#6390F0",
  grass: "#7AC74C",
  electric: "#F7D02C",
  psychic: "#F95587",
  ice: "#96D9D6",
  dragon: "#6F35FC",
  dark: "#705746",
  fairy: "#D685AD",
  normal: "#A8A77A",
  poison: "#A33EA1",
  fighting: "#C22E28",
  ground: "#E2BF65",
  flying: "#A98FF3",
  rock: "#B6A136",
  bug: "#A6B91A",
  ghost: "#735797",
  steel: "#B7B7CE",
};

export default function Badge({ type, text, className = "", ...props }) {
  const bgColor = typeColors[type.toLowerCase()] || "#777";
  const textColor =
    type.toLowerCase() === "electric" || type.toLowerCase() === "ice"
      ? "#333"
      : "#fff";

  return (
    <span
      className={`${styles.badge} ${className}`}
      style={{ backgroundColor: bgColor, color: textColor }}
      {...props}
    >
      {text || type}
    </span>
  );
}
