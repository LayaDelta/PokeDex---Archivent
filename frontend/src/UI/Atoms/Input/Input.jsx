import style from "./Input.module.css";

function Input({ placeholder, type, className, ...props }) {
  return (
    <input
      type={type}
      placeholder={placeholder}
      className={`form-control ${className} ${style.inp}`}
      {...props}
    />
  );
}

export default Input;