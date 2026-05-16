// Este componente permite filtrar products por categoría.
// Recibe la categoría seleccionada, la función para cambiarla y la lista de categorías.

const CategoryFilter = ({ selectedCategory, categories, onCategoryChange }) => {
  return (
    <div className="form-group">
      <label htmlFor="category">Filtrar por categoría</label>

      <select
        id="category"
        value={selectedCategory}
        onChange={onCategoryChange}
      >
        <option value="Todas">Todas</option>

        {categories.map((category) => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </select>
    </div>
  );
};

export default CategoryFilter;