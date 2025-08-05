"use client";
import { useParams } from "next/navigation";
import { products } from "../../../data/products";
import Image from "next/image";
import Link from "next/link";
import { Product } from "../../../types/product";

export default function CategoryPage() {
  const { category } = useParams(); // gets the category from URL
  const filteredProducts = products.filter((p) => p.category === category);

  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{ marginBottom: "20px" }}>
        {category ? category.toString().toUpperCase() : "Category"}
      </h1>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "20px" }}>
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <Link href={`/product/${product.productId}`} key={product.productId}>
              <div
                style={{
                  border: "1px solid #ccc",
                  borderRadius: "8px",
                  padding: "10px",
                  textAlign: "center",
                  cursor: "pointer",
                  background: "#fff",
                }}
              >
                <Image
                  src={product.imageUrl}
                  alt={product.name}
                  width={200}
                  height={250}
                  style={{ borderRadius: "8px" }}
                />
                <h3>{product.name}</h3>
                {<p style={{ color: "gray" }}>{product.brand}</p>}
                <p>
                  <b>₹{product.price}</b>{" "}
                  <span style={{ textDecoration: "line-through", color: "gray" }}>
                    ₹{product.originalPrice}
                  </span>{" "}
                  <span style={{ color: "green" }}>{product.discount}</span>
                </p>
              </div>
            </Link>
          ))
        ) : (
          <p>No products available in this category.</p>
        )}
      </div>
    </div>
  );
}
