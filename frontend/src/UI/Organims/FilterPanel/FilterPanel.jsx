import TypeFilter from "../../Molecules/TypeFilter/TypeFilter";
import styles from "./FilterPanel.module.css";

export default function FilterPanel({ types, selectedTypes, onTypeChange }) {
  return (
    <div className={`card shadow-sm p-3 mb-3 ${styles.filterPanel}`}>
      <h5 className={styles.title}>Filtrar por tipo</h5>

      <div className={styles.filterRow}>
        <TypeFilter
          types={types}
          selectedTypes={selectedTypes}
          onChange={onTypeChange}
        />
      </div>
    </div>
  );
}
