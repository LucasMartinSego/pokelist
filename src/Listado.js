const Listado = ({ tecnologias }) => {
  return (
    <ul>
      {tecnologias.map((el, index) => (
        <li key={index}>{el}</li>
      ))}
    </ul>
  );
};

export default Listado;
