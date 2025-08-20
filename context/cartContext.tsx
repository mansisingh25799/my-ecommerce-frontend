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
    increaseQuantity: (_id: string) => void;
    decreaseQuantity: (_id: string) => void;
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
        const existingProduct = prev.find(item => item._id === product._id);
        if (existingProduct) {
          return prev.map(item =>
            item._id === product._id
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
                  if (item._id === product._id) {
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
      prev.some(item => item._id === product._id)
      ? prev.filter(item => item._id !== product._id)
      : [...prev, product]
  );

    };

    const increaseQuantity = (_id: string) => {
        setCart((prev) =>
            prev.map(item =>
                item._id === _id
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            )
        );
    };

    const decreaseQuantity = (_id: string) => {
        setCart((prev) =>
            prev
                .map(item =>
                    item._id === _id
                        ? { ...item, quantity: item.quantity - 1 }
                        : item
                )
                .filter(item => item.quantity > 0)
        );
    };



    return(
        <CartContext.Provider value={{cart, AddToCart, RemoveFromCart, wishlist, toggleWishlist, increaseQuantity, decreaseQuantity}}>
            {children}
        </CartContext.Provider>
    );
};

