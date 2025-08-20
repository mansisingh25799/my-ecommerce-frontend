// components/CartModal.tsx
'use client';

import React from 'react';
import styles from './Modal.module.css';
import { useCart } from '../../context/cartContext';
import { CartProduct } from '@/product';

export default function CartModal({ onClose }: { onClose: () => void }) {
  const { cart, increaseQuantity, decreaseQuantity } = useCart();

  function addToCart(item: CartProduct): void {
    throw new Error('Function not implemented.');
  }

  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modalContent}>
        <h2>Your Cart</h2>
        {cart.length === 0 ? <p>No items in cart.</p> :
          <ul>
            {cart.map((item) => (
              <li key={item._id} className={styles.cartItem}>
                <img
                  src={item.image} 
                  alt={item.name} 
                  className={styles.cartItemImage} 
                />
                <div className={styles.cartItemDetails}>
                  <p className={styles.itemName}>{item.name}</p>
                  <p>Price: ₹{item.price}</p>

                  <div className={styles.qtyWrapper}>
                    
                    <span>Qty:</span>
                    <div className={styles.qtyControl}>
                      <button onClick={() => decreaseQuantity(item._id!)}>-</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => increaseQuantity(item._id!)}>+</button>
                    </div>
                  </div>

                  <p>Subtotal: ₹{item.price * item.quantity}</p>
                </div>
                
              </li>
            ))}
          </ul>
        }
        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
}
