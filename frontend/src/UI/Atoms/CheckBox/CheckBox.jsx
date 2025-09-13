// src/components/Atoms/Checkbox/Checkbox.jsx
export default function Checkbox({ label, checked, onChange, value }) {
  return (
    <label>
      <input
        type="checkbox"
        value={value}
        checked={checked}
        onChange={onChange}
      />
      {label}
    </label>
  );
}
