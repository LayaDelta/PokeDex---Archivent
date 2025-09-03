
function Text({ children, className, ...props }) {
  return (
    <p className={`mb-0 ${className}`} {...props}>
      {children}
    </p>
  );
}

export default Text;
