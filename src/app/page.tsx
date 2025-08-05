'use client';


import ProductList from '../../components/ProductList/ProductList';
import Navbar from '../../components/Navbar/Navbar';
import { Product } from '../../types/product';
import { useCart } from '../../context/cartContext';

const sampleProducts: Product[] = [
  { productId: 1, name: 'T-Shirt', price: 499, imageUrl: "/assets/tshirt.jpg", ratings: 4.2, description: 'colorblocked blue cotton T-shirt' },
  { productId: 2, name: 'Jeans', price: 1199, imageUrl: "/assets/jeans.jpg", ratings: 4.5, description:'Charcoal denim jeans' },
  { productId: 3, name: 'Shoes', price: 1499, imageUrl: "/assets/shoes.jpg", ratings: 4.0, description: 'white sneaker' },
];


export default function HomePage() {
  const { cart, AddToCart, RemoveFromCart } = useCart();

  return (
    <>
      <Navbar/>
      <main style={{ padding: '20px' }}></main>
      <ProductList
        products={sampleProducts}
        onAddToCart={AddToCart}
        onRemoveFromCart={RemoveFromCart}
        cartItems={cart}
      />
      
    </>
  );
}
