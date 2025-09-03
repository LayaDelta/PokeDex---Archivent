

function Image({ src, alt, className = "", ...props }) {
  return (
    <img src={src} alt={alt} className={`img-fluid ${className}`} {...props} />
  );
}

export default Image;
