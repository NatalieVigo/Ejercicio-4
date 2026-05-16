// Este componente recibe información desde App.jsx mediante props.
// value: valor actual del input.
// onSearchChange: función que actualiza el estado de búsqueda.

const SearchBar = ({ value, onSearchChange }) => {
  return (
    <div className="form-group">
      <label htmlFor="search">Buscar producto</label>

      <input
        id="search"
        type="text"
        placeholder="Ejemplo: Practicante de Sistemas (ノಠ益ಠ)ノ 彡 ┻━┻"
        value={value}
        onChange={onSearchChange}
      />
    </div>
  );
};

export default SearchBar;