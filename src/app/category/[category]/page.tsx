"use client";

import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Product } from "../../../../types/product";
import { useEffect, useState } from "react";

export default function CategoryPage() {
  const { category } = useParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!category) return;

    setLoading(true);
    setError(null);

    // category is a string
    const categoryStr = Array.isArray(category) ? category[0] : category;

    fetch(`http://127.0.0.1:8000/products?category=${categoryStr.toLowerCase()}`)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        return res.json();
      })
      .then((data) => {
        console.log("Fetched products:", data);
        setProducts(data.products || []);
      })
      .catch((err) => {
        console.error("Error fetching products:", err);
        setError("Failed to load products.");
      })
      .finally(() => setLoading(false));
  }, [category]);

  if (loading) {
    return <p style={{ padding: "20px" }}>Loading products...</p>;
  }

  if (error) {
    return <p style={{ padding: "20px", color: "red" }}>{error}</p>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{ marginBottom: "20px" }}>
        {category ? category.toString().toUpperCase() : "Category"}
      </h1>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "20px",
        }}
      >
        {products.length > 0 ? (
          products.map((product) => {
            // Determine image URL or fallback
            const imageUrl = product.image?.startsWith("http")
            ? product.image
            : `http://127.0.0.1:8000/${product.image?.replace(/^\/+/, "")}`;

            return (
              <Link href={`/product/${product._id}`} key={product._id}>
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
                    src={product.image}
                    alt={product.name}
                    width={200}
                    height={250}
                    style={{ borderRadius: "8px", objectFit: "cover" }}
                  />
                  <h3>{product.name}</h3>
                  <p style={{ color: "black" }}>{product.brand}</p>
                  <p>
                    <b>₹{product.price}</b>{" "}
                    <span style={{ textDecoration: "line-through", color: "black" }}>
                      ₹{product.originalPrice}
                    </span>{" "}
                    <span style={{ color: "green" }}>{product.discount}</span>
                  </p>
                </div>
              </Link>
            );
          })
        ) : (
          <p>No products available in this category.</p>
        )}
      </div>
    </div>
  );
}