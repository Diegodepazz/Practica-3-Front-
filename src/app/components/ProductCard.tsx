import Link from "next/link";
import { Product } from "../types";
import CardWrapper from "./CardWrapper";

type ProductCardProps = {
  product: Product;
};

const ProductCard = ({ product }: ProductCardProps) => {
  return (
    <CardWrapper>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "12px",
          height: "100%",
        }}
      >
        <img
          src={product.thumbnail}
          alt={product.title}
          style={{
            width: "100%",
            height: "220px",
            objectFit: "cover",
            borderRadius: "12px",
          }}
        />

        <h3
          style={{
            fontSize: "20px",
            fontWeight: "bold",
            margin: 0,
          }}
        >
          {product.title}
        </h3>

        <span
          style={{
            display: "inline-block",
            width: "fit-content",
            padding: "6px 10px",
            borderRadius: "999px",
            backgroundColor: "#eef2ff",
            fontSize: "14px",
          }}
        >
          {product.category}
        </span>

        <p
          style={{
            fontSize: "22px",
            fontWeight: "bold",
            margin: 0,
          }}
        >
          ${product.price}
        </p>

        <Link
          href={`/product/${product.id}`}
          style={{
            marginTop: "auto",
            textAlign: "center",
            textDecoration: "none",
            backgroundColor: "#111827",
            color: "#ffffff",
            padding: "10px 14px",
            borderRadius: "10px",
            fontWeight: "bold",
          }}
        >
          Ver detalles
        </Link>
      </div>
    </CardWrapper>
  );
};

export default ProductCard;