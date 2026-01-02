import React, { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import Listado from "./Listado.js";
import ListadoPokemon from "./ListadoPokemon.js";

const App = () => {
  const nombreUsuario = "Programador";
  const lista = ["React", "JS", "Vite"];
  const listaPokes = [
    "https://pokeapi.co/api/v2/pokemon/1",
    "https://pokeapi.co/api/v2/pokemon/4",
    "https://pokeapi.co/api/v2/pokemon/7",
  ];

  const [logueado, setLogueado] = useState(false);
  const cambiarEstado = () => {
    setLogueado(!logueado);
  };

  return (
    <main>
      <h1> Mi primera App en 4hs </h1>

      <p>Bienvenido, {nombreUsuario}</p>

      {logueado ? (
        <button onClick={cambiarEstado}>Cerrar Sesión</button>
      ) : (
        <button onClick={cambiarEstado}>Iniciar Sesión</button>
      )}
      <Listado tecnologias={lista} />
      <ul className="pokemon-grid">
        {listaPokes.map((url, index) => (
          <ListadoPokemon key={index} url={url} />
        ))}
      </ul>
    </main>
  );
};

export default App;
