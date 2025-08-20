'use client';

import axios from "axios";
import { useEffect, useState } from "react";
import ProductList from '../../components/ProductList/ProductList';
import Navbar from '../../components/Navbar/Navbar';
import { Product } from '../../types/product';
import { useCart } from '../../context/cartContext';





export default function HomePage() {
  const { cart, AddToCart, RemoveFromCart } = useCart();
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
  axios.get("http://localhost:8000/products")
    .then((response) => {
      setProducts(response.data.products || response.data);
    })
    .catch((error) => {
      console.error("Error fetching products:", error);
    });
}, []);

  return (
    <>
      
      <main style={{ padding: '20px' }}></main>
      <ProductList
        products={products}
        onAddToCart={AddToCart}
        onRemoveFromCart={RemoveFromCart}
        cartItems={cart}
      />
      
    </>
  );
}
