// components/CartModal.tsx
'use client';

import React from 'react';
import styles from './Modal.module.css';
import { useCart } from '../../context/cartContext';

export default function CartModal({ onClose }: { onClose: () => void }) {
  const { cart } = useCart();

  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modalContent}>
        <h2>Your Cart</h2>
        {cart.length === 0 ? <p>No items in cart.</p> :
          <ul>
            {cart.map((item) => (
              <li key={item.productId}>
                {item.name} x {item.quantity}
              </li>
            ))}
          </ul>
        }
        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
}
