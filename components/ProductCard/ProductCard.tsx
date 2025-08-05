'use client'

import React from "react";
import { Product } from '../../types/product';
import styles from './ProductCard.module.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { faHeart as solidHeart } from '@fortawesome/free-solid-svg-icons';
import { faHeart as regularHeart } from '@fortawesome/free-regular-svg-icons';



type ProductCardProps = {
    product: Product
    onAddToCart?: (product: Product) => void;
    onRemove?: (product: Product) => void;
    isInCart?: boolean;
    quantity?: number;
    onWishlistToggle: (productId: number) => void;
    isWishlisted?: boolean;
    
}

export default function ProductCard({product, onAddToCart, onRemove, quantity = 0, onWishlistToggle, isWishlisted}: ProductCardProps){

    const handleAdd = () => {
        if (onAddToCart) onAddToCart(product);
    };

    const handleRemove = () => {
        if (onRemove) onRemove(product);
    };

    const handleWhishlistClick = () => {
        onWishlistToggle(product.productId);
    }

    return(
        <div className={styles.card}>
            <div className={styles.imageContainer}>
                <div className={styles.wishlistIcon} onClick={handleWhishlistClick}>
                    <FontAwesomeIcon
                        icon={(isWishlisted ? solidHeart : regularHeart) as IconDefinition}
                        className={styles.heartIcon}
                    />

                </div>
                <img 
                    src={product.imageUrl || 'https://via.placeholder.com/250x160'}
                    alt={product.name}
                    className={styles.image} />
            </div>
            <h3 className={styles.name}>{product.name}</h3>
            <p className={styles.price}>₹{product.price}</p>
            {typeof quantity === 'number' && quantity > 0 && (<p className={styles.inCart}>In Cart: {quantity}</p>)}
            <button onClick={handleAdd} className={styles.addBtn}>Add to Cart</button>
            <button onClick={handleRemove} className={styles.removeBtn}>Remove</button>
        </div>
    );


}