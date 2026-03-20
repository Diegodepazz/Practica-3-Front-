"use client";

import { useEffect, useMemo, useState } from "react";
import SearchBar from "./components/SearchBar";
import ProductGrid from "./components/ProductGrid";
import SectionContainer from "./components/SectionContainer";
import { getProducts } from "./lib/api/products";
import { Product } from "./types";

const HomePage = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const data = await getProducts();
        setProducts(data);
      } catch (error) {
        console.error("Error al cargar productos:", error);
      }
    };

    loadProducts();
  }, []);

  const filteredProducts = useMemo(() => {
    return products.filter((product) =>
      product.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [products, searchTerm]);

  return (
    <main>
      <SectionContainer title="Catálogo de Productos">
        <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

        <p
          style={{
            marginBottom: "20px",
            fontSize: "16px",
          }}
        >
          Resultados encontrados: <strong>{filteredProducts.length}</strong>
        </p>

        <ProductGrid products={filteredProducts} />
      </SectionContainer>
    </main>
  );
};

export default HomePage;