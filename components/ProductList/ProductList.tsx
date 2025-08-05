import { useState } from 'react';
import { Product } from '../../types/product';
import ProductCard from '../ProductCard/ProductCard';
import styles from './ProductList.module.css';
import { useCart } from '../../context/cartContext';


type Props= {
    products: Product[]
    onAddToCart?: (product: Product) => void;
    onRemoveFromCart?: (product: Product) => void;
    cartItems?: Product[];

}




export default function ProductList({products, onAddToCart,onRemoveFromCart,  cartItems=[]}: Props){

  const {wishlist, toggleWishlist} = useCart();
  //const [wishlist, setWishlist] = useState<number[]>([]);


    return(
        <div className={styles.grid}>
      {products.map((product) => (
        <ProductCard
          key={product.productId}
          product={product}
          onAddToCart={onAddToCart}
          onRemove={onRemoveFromCart}
          isInCart={cartItems.some((item) => item.productId === product.productId)}
          quantity={cartItems.find((item) => item.productId === product.productId)?.quantity || 0}
          onWishlistToggle={() => toggleWishlist(product)}
          isWishlisted={wishlist.some(item => item.productId === product.productId)}
        />
      ))}
    </div>
    )
}