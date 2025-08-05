'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';;
import { CartProduct, Product } from "../types/product";


type cartContextType = {
    cart: CartProduct[]
    AddToCart: (product: Product) => void
    RemoveFromCart: (product: Product) => void
    wishlist: Product[];
   // addToWishlist?: (product: Product) => void;
   // removeFromWishlist?: (product: Product) => void;
    toggleWishlist: (product: Product) => void;
}




const CartContext = createContext<cartContextType | undefined>(undefined);

export const useCart = ():  cartContextType => {
    const context = useContext(CartContext);
    if(!context){
        throw new Error('useCart must be used within a CartProvider');
    }

    return context;
}

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cart, setCart] = useState<CartProduct[]>([]); 
  const [wishlist, setWishlist] = useState<Product[]>([]);

    const AddToCart = (product: Product) => {
      setCart((prev) => {
        const existingProduct = prev.find(item => item.productId === product.productId);
        if (existingProduct) {
          return prev.map(item =>
            item.productId === product.productId
              ? { ...item, quantity: item.quantity + 1 }
              : item
          );
        } else {
          return [...prev, { ...product, quantity: 1 }];
        }
      });
    };

    const RemoveFromCart = (product: Product) => {
      setCart((prevCart) => {
          return prevCart
              .map((item) => {
                  if (item.productId === product.productId) {
                      const updatedQuantity = (item.quantity || 1) - 1;
                      return { ...item, quantity: updatedQuantity };
                  }
                  return item;
              })
              .filter((item) => item.quantity! > 0); // Remove items with 0 quantity
      });
    };

    const toggleWishlist = (product: Product) => {
      setWishlist(prev =>
      prev.some(item => item.productId === product.productId)
      ? prev.filter(item => item.productId !== product.productId)
      : [...prev, product]
  );

    };


    return(
        <CartContext.Provider value={{cart, AddToCart, RemoveFromCart, wishlist, toggleWishlist}}>
            {children}
        </CartContext.Provider>
    );
};

