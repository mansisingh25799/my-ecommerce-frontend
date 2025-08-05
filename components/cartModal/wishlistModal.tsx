// components/WishlistModal.tsx
'use client';

import React from 'react';
import styles from './Modal.module.css';
import { useCart } from '../../context/cartContext';

export default function WishlistModal({ onClose }: { onClose: () => void }) {
  const { wishlist } = useCart();

  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modalContent}>
        <h2>Your Wishlist</h2>
        {wishlist.length === 0 ? <p>No items in wishlist.</p> :
          <ul>
            {wishlist.map((item) => (
              <li key={item.productId}>{item.name}</li>
            ))}
          </ul>
        }
        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
}
