import ProductCard from "./ProductCard";

// Este componente renderiza la lista de products.
// Usa map para convertir cada producto en una card.

const ProductList = ({ products, favorites, onToggleFavorite }) => {
  if (products.length === 0) {
    return (
      <p className="empty-message">
        No existen products que coincidan con la búsqueda o filtro.
      </p>
    );
  }

  return (
    <section className="product-grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          isFavorite={favorites.includes(product.id)}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </section>
  );
};

export default ProductList;