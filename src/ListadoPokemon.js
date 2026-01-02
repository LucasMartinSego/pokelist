import React, { useState, useEffect } from "react";

const ListadoPokemon = ({ url }) => {
  const [datosPoke, setDatosPoke] = useState(null);

  useEffect(() => {
    fetch(url)
      .then((res) => res.json())
      .then((data) => setDatosPoke(data));
  }, [url]);

  if (!datosPoke) return <li>Cargando...</li>;

  return (
    <li>
      {datosPoke.name}
      <img src={datosPoke.sprites.front_default} alt={datosPoke.name} />
    </li>
  );
};

export default ListadoPokemon;
