import { useEffect, useState } from "react";
import "./App.css";

import { initialProducts } from "./data/products";
import SearchBar from "./components/SearchBar";
import CategoryFilter from "./components/CategoryFilter";
import ProductList from "./components/ProductList";

const App = () => {
  // Estado para guardar la lista de products.
  // https://react.dev/reference/react/useState
  const [products, setProducts] = useState([]);

  // Estado para guardar el texto escrito en el buscador.
  const [search, setSearch] = useState("");

  // Estado para guardar la categoría seleccionada.
  const [selectedCategory, setSelectedCategory] = useState("Todas");

  // Estado para guardar los ids de products favoritos.
  const [favorites, setFavorites] = useState([]);

  // Estado auxiliar para evitar guardar favoritos antes de cargarlos desde localStorage.
  const [favoritesLoaded, setFavoritesLoaded] = useState(false);

  // useEffect para cargar la lista inicial de products.
  // El array vacío [] indica que se ejecuta solo una vez al montar el componente.

  // https://react.dev/reference/react/useEffect
  useEffect(() => {
    setProducts(initialProducts);
  }, []);

  // useEffect para recuperar favoritos guardados en localStorage.
  useEffect(() => {
    const storedFavorites = localStorage.getItem("favoriteProducts");

    if (storedFavorites) {
      setFavorites(JSON.parse(storedFavorites));
    }

    setFavoritesLoaded(true);
  }, []);

  // useEffect para guardar favoritos cada vez que cambian.
  useEffect(() => {
    if (favoritesLoaded) {
      localStorage.setItem("favoriteProducts", JSON.stringify(favorites));
    }
  }, [favorites, favoritesLoaded]);

  // Arrow function para actualizar el texto de búsqueda.
  const handleSearchChange = (event) => {
    setSearch(event.target.value);
  };

  // Arrow function para actualizar la categoría seleccionada.
  const handleCategoryChange = (event) => {
    setSelectedCategory(event.target.value);
  };

  // Arrow function para agregar o quitar favoritos.
  const toggleFavorite = (productId) => {
    setFavorites((currentFavorites) => {
      const productIsFavorite = currentFavorites.includes(productId);

      if (productIsFavorite) {
        return currentFavorites.filter((id) => id !== productId);
      }

      return [...currentFavorites, productId];
    });
  };

  // Se obtienen categorías únicas usando Set.
  const categories = [...new Set(products.map((product) => product.categoria))];

  // Se filtran los products según búsqueda y categoría.
  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.nombre
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      selectedCategory === "Todas" || product.categoria === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <main className="app-container">
      <section className="header">
        <h1>Catálogo interactivo de products</h1>
        <p>
          Busca products, filtra por categoría y marca tus favoritos usando
          React Hooks.
        </p>
      </section>

      <section className="controls">
        <SearchBar value={search} onSearchChange={handleSearchChange} />

        <CategoryFilter
          selectedCategory={selectedCategory}
          categories={categories}
          onCategoryChange={handleCategoryChange}
        />
      </section>

      <section className="stats">
        <p>products visibles: {filteredProducts.length}</p>
        <p>Favoritos: {favorites.length}</p>
      </section>

      <ProductList
        products={filteredProducts}
        favorites={favorites}
        onToggleFavorite={toggleFavorite}
      />
    </main>
  );
};

export default App;