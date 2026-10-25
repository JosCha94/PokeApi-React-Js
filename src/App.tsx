import { useEffect, useState } from "react";
// import heroImg from "./assets/hero.png";
// import reactLogo from "./assets/react.svg";
// import viteLogo from "./assets/vite.svg";
import "./App.css";

type Pokemon = {
  id: number;
  name: string;
  image: string;
};

function App() {
  const [count, setCount] = useState(1);
  const [pokemon, setPokemon] = useState<Pokemon>({
    id: 0,
    name: "",
    image: "",
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // const controller = new AbortController();

    async function load() {
      //  setLoading(true);
      setError(null);
      try {
        const response = await fetch(
          `https://pokeapi.co/api/v2/pokemon/${count}`,
          // { signal: controller.signal },
        );
        if (!response.ok) throw new Error("No se pudo cargar Pokémon");
        const data = await response.json();

        setPokemon({
          id: data.id,
          name: data.name,
          image: data.sprites.other.home.front_default,
        });
      } catch (err) {
        setError(err instanceof Error ? err.message : "Error desconocido");
      } finally {
        setLoading(false);
      }
    }
    load();
    // return () => controller.abort();
  }, [count]);
  if (loading) return <p>Cargando...</p>;
  if (error) return <p>{error}</p>;

  return (
    <>
      <section id="center">
        {loading ? (
          <p>Cargando...</p>
        ) : (
          <div className="hero">
            <img src={pokemon.image} alt={pokemon.name} className="w-48 h-48" />
            <p className="text-2xl font-bold capitalize">{pokemon.name}</p>
          </div>
        )}
        <div>
          <h1>Buscador de Pokémon</h1>
          <p className="text-[#a0aec0]">
            Haz clic en los botones para cambiar de Pokémon o explorar la lista
          </p>
        </div>
        <div className="flex gap-4">
          <button
            type="button"
            className="counter cursor-pointer"
            onClick={() => setCount((count) => count - 1)}
            disabled={count === 1}
          >
            Previous Pokémon: {count - 1}
          </button>
          <div className="counter cursor-default">Pokémon ID: {count}</div>
          <button
            type="button"
            className="counter cursor-pointer"
            onClick={() => setCount((count) => count + 1)}
          >
            Next Pokémon: {count + 1}
          </button>
        </div>
      </section>
    </>
  );
}

export default App;
