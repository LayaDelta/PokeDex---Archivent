import { handleTypeSelection } from "../../../Utils/typeFilterUtils";
import Badge from "../../Atoms/Badge/Badge";
import styles from "./TypeFilter.module.css";

export default function TypeFilter({ types, selectedTypes, onChange, max = 2 }) {
  const handleChange = (value, checked) => {
    const newSelection = handleTypeSelection(selectedTypes, value, checked, max);
    onChange(value, checked, newSelection);
  };

  const isLimitReached = selectedTypes.length >= max;

  return (
    <div className={styles.typeFilter}>
      {types.map((type) => {
        const isSelected = selectedTypes.includes(type);
        const disabled = !isSelected && isLimitReached;

        return (
          <label
            key={type}
            className={`${styles.badgeLabel} ${isSelected ? styles.selected : ""} ${
              disabled ? styles.disabled : ""
            }`}
          >
            <input
              type="checkbox"
              value={type}
              checked={isSelected}
              disabled={disabled}
              onChange={(e) => handleChange(e.target.value, e.target.checked)}
              style={{ display: "none" }}
            />
            <Badge type={type} text={type} />
          </label>
        );
      })}
    </div>
  );
}
