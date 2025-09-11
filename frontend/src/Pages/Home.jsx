// src/Pages/HomePage.jsx
import useHomePage from "../Hooks/UseHome";
import HomeTemplate from "../UI/Templates/HomeTemplate/HomeTemplate";

export default function HomePage() {
  const { pokemons, loading, onPrev, onNext } = useHomePage(20);

  return (
    <HomeTemplate
      pokemons={pokemons}
      loading={loading}
      onPrev={onPrev}
      onNext={onNext}
    />
  );
}
