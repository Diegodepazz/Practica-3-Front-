"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { getProductById } from "../../lib/api/products";
import SectionContainer from "../../components/SectionContainer";
import CardWrapper from "../../components/CardWrapper";
import { Product } from "../../types";

const ProductDetailPage = () => {
  const params = useParams();
  const id = params.id as string;

  const [product, setProduct] = useState<Product | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadProduct = async () => {
      try {
        setLoading(true);
        setError("");
        const data = await getProductById(id);
        setProduct(data);
        setCurrentIndex(0);
      } catch (err) {
        console.error(err);
        setError("No se pudo cargar el producto.");
      } finally {
        setLoading(false);
      }
    };

    if (id) loadProduct();
  }, [id]);

  const prevImage = () => {
    if (!product) return;
    setCurrentIndex((prev) =>
      prev === 0 ? product.images.length - 1 : prev - 1
    );
  };

  const nextImage = () => {
    if (!product) return;
    setCurrentIndex((prev) =>
      prev === product.images.length - 1 ? 0 : prev + 1
    );
  };

  if (loading) {
    return (
      <main>
        <SectionContainer title="Ficha de producto">
          <p>Cargando producto...</p>
        </SectionContainer>
      </main>
    );
  }

  if (error || !product) {
    return (
      <main>
        <SectionContainer title="Ficha de producto">
          <Link href="/" style={{ display: "inline-block", marginBottom: "20px" }}>
            ← Volver al catálogo
          </Link>
          <p>{error || "Producto no encontrado."}</p>
        </SectionContainer>
      </main>
    );
  }

  return (
    <main>
      <SectionContainer title="Ficha de producto">
        <div style={{ marginBottom: "20px" }}>
          <Link
            href="/"
            style={{
              textDecoration: "none",
              color: "#111827",
              fontWeight: "bold",
            }}
          >
            ← Volver al catálogo
          </Link>
        </div>

        <CardWrapper>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
              gap: "24px",
            }}
          >
            <div>
              <div style={{ position: "relative", marginBottom: "16px" }}>
                <img
                  src={product.images[currentIndex]}
                  alt={`${product.title} ${currentIndex + 1}`}
                  style={{
                    width: "100%",
                    maxHeight: "420px",
                    objectFit: "contain",
                    borderRadius: "12px",
                    backgroundColor: "#fff",
                  }}
                />

                {product.images.length > 1 && (
                  <>
                    <button
                      onClick={prevImage}
                      style={{
                        position: "absolute",
                        top: "50%",
                        left: "10px",
                        transform: "translateY(-50%)",
                        width: "40px",
                        height: "40px",
                        borderRadius: "50%",
                        border: "none",
                        backgroundColor: "rgba(0,0,0,0.6)",
                        color: "white",
                        fontSize: "22px",
                        cursor: "pointer",
                      }}
                    >
                      ‹
                    </button>

                    <button
                      onClick={nextImage}
                      style={{
                        position: "absolute",
                        top: "50%",
                        right: "10px",
                        transform: "translateY(-50%)",
                        width: "40px",
                        height: "40px",
                        borderRadius: "50%",
                        border: "none",
                        backgroundColor: "rgba(0,0,0,0.6)",
                        color: "white",
                        fontSize: "22px",
                        cursor: "pointer",
                      }}
                    >
                      ›
                    </button>
                  </>
                )}
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(3, 1fr)",
                  gap: "10px",
                }}
              >
                {product.images.map((img, i) => (
                  <img
                    key={i}
                    src={img}
                    alt={`${product.title} miniatura ${i + 1}`}
                    onClick={() => setCurrentIndex(i)}
                    style={{
                      width: "100%",
                      height: "90px",
                      objectFit: "cover",
                      borderRadius: "8px",
                      cursor: "pointer",
                      border:
                        currentIndex === i ? "2px solid black" : "1px solid #ddd",
                    }}
                  />
                ))}
              </div>
            </div>

            <div>
              <h1 style={{ marginBottom: "12px" }}>{product.title}</h1>

              <p style={{ marginBottom: "10px" }}>
                <strong>Categoría:</strong> {product.category}
              </p>

              <p style={{ marginBottom: "10px" }}>
                <strong>Marca:</strong> {product.brand ?? "No disponible"}
              </p>

              <p style={{ marginBottom: "10px" }}>
                <strong>Precio:</strong> ${product.price}
              </p>

              <p style={{ marginBottom: "10px" }}>
                <strong>Valoración:</strong> {product.rating}
              </p>

              <p style={{ marginBottom: "10px" }}>
                <strong>Stock:</strong> {product.stock}
              </p>

              <p style={{ marginBottom: "10px" }}>
                <strong>Descripción:</strong> {product.description}
              </p>

              <p style={{ marginBottom: "10px" }}>
                <strong>Peso:</strong>{" "}
                {product.weight !== undefined ? `${product.weight} g` : "No disponible"}
              </p>

              <p style={{ marginBottom: "10px" }}>
                <strong>Dimensiones:</strong>{" "}
                {product.dimensions
                  ? `${product.dimensions.width} x ${product.dimensions.height} x ${product.dimensions.depth}`
                  : "No disponible"}
              </p>
            </div>
          </div>
        </CardWrapper>
      </SectionContainer>
    </main>
  );
};

export default ProductDetailPage;