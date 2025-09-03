
function Heading({ level = 1, children, className = "", ...props }) {
  const Tag = `h${level}`; 
  return (
    <Tag className={`fw-bold ${className}`} {...props}>
      {children}
    </Tag>
  );
}

export default Heading;
