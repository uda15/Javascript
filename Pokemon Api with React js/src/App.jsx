import { useEffect, useState } from 'react';

const App = () => {
  const [pokemon, setPokemon] = useState([]);

  const API = "https://pokeapi.co/api/v2/pokemon?limit=124";

  const fetchPokemon = async () => {
    try {
      const res = await fetch(API);
      const data = await res.json();

      const detailedPokemonData = data.results.map(async (curPokemon) => {
        const res = await fetch(curPokemon.url);
        const data = await res.json();
        return data;
      });

      const detailedResponses = await Promise.all(detailedPokemonData);
      setPokemon(detailedResponses);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchPokemon();
  }, []);

  return (
    <div>
      {pokemon.map((curPokemon) => (
        <div key={curPokemon.id} className="pokemon-card">
          <h2>{curPokemon.name}</h2>
          <img src={curPokemon.sprites.front_default} alt={curPokemon.name} />
          <p>Height: {curPokemon.height}</p>
          <p>Weight: {curPokemon.weight}</p>
        </div>
      ))}
    </div>
  );
};

export default App;