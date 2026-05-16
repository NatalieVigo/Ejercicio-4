import { useState } from "react";

// Este componente representa un solo producto.
// Recibe el producto, si está marcado como favorito y la función para cambiar ese estado.

const ProductCard = ({ product, isFavorite, onToggleFavorite }) => {
  // Estado local para controlar si el producto está disponible o agotado.
  const [inStock, setInStock] = useState(true);

  // Función flecha que alterna el estado de stock.
  const toggleStock = () => setInStock((current) => !current);

  return (
    <article className="product-card">
      <div>
        <h3>{product.nombre}</h3>
        <span className="category">{product.categoria}</span>
      </div>

      <p>{product.descripcion}</p>

      <strong>S/ {product.precio}</strong>

      <div className="card-actions">
        <button onClick={() => onToggleFavorite(product.id)}>
          {isFavorite ? "Quitar de favoritos" : "Agregar a favoritos"}
        </button>

        <button onClick={toggleStock}>
          {inStock ? "Disponible" : "Agotado"}
        </button>
      </div>
    </article>
  );
};

export default ProductCard;