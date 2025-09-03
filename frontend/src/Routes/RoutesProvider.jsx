import { Navigate, Route, Routes } from "react-router-dom";
import Home from "../Pages/Home";

const RoutesProvider = () => {
  return (
    <Routes>
      {/* Redirige / a /page/1 */}
      <Route path="/" element={<Navigate to="/page/1" replace />} />
      
      {/* Ruta con número de página */}
      <Route path="/page/:page" element={<Home />} />
    </Routes>
  );
};

export default RoutesProvider;
