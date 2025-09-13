export default function errorHandler(err, req, res, next) {
  console.error("❌ Error:", err.message);

  const status = err.message.includes("no encontrado") ? 404 : 500;

  res.status(status).json({
    error: err.message || "Error interno del servidor",
  });
}
