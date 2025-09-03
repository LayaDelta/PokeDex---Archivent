

function Card({ children, className, ...props }) {
  return (
    <div className={`card p-3 shadow-sm ${className}`} {...props}>
      {children}
    </div>
  );
}

export default Card;
