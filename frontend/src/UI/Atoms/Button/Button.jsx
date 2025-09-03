function Button({ text, CustomClass, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`btn btn-danger btn-lg px-4 py-2 fw-bold text-uppercase rounded-4 shadow-lg border border-dark ${CustomClass}`}
    >
      {text}
    </button>
  );
}

export default Button;
