// src/Pages/HomePage.jsx
import { useNavigate, useParams } from "react-router-dom";
import usePokemon from "../Hooks/usePokemon";
import HomeTemplate from "../UI/Templates/HomeTemplate/HomeTemplate";

export default function HomePage() {
  const { page } = useParams();
  const navigate = useNavigate();

  const currentPage = Math.max(1, parseInt(page, 10) || 1);
  const { data: pokemons, loading } = usePokemon(currentPage, 20);

  console.log("👉 Pokemons en HomePage:", pokemons);

  return (
    <HomeTemplate
      pokemons={pokemons}
      loading={loading}
      onPrev={() => {
        if (currentPage > 1) navigate(`/page/${currentPage - 1}`);
      }}
      onNext={() => navigate(`/page/${currentPage + 1}`)}
    />
  );
}
