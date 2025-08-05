'use client';

import React, { useState } from "react";
import logo from "./public/assets/logo.png"
import Image from "next/image";
import styles from './Navbar.module.css';
import NavbarLink from "./NavbarLink";
import NavbarIcon from "./NavbarIcon";
import SearchBar from "./SearchBar";
import { NavbarIconType, NavbarLinkType } from "../../types/product";
import { FaHeart,  FaShoppingBag, FaUser } from "react-icons/fa";
import { useCart } from "../../context/cartContext";
import WishlistModal from "../cartModal/wishlistModal";
import CartModal from "../cartModal/cartModal";




const navLinks: NavbarLinkType[] = [
    {label:'MEN' ,  href: '#', subMenu: [
        {label: 'T-Shirts', href: '/tshirts'},
        {label: 'Jeans', href: '/jeans'},
        {label: 'Shirts', href: '/shirts'},
        {label: 'Jackets', href: '/jackets'}
    ]},
    {label:'WOMEN' ,  href: '#', subMenu: [
        {label: 'Dresses', href: '/dresses'},
        {label: 'Tops', href: '/tops'},
        {label: 'Skirts', href: '/skirts'},
        {label: 'Handbags', href: '/handbags'}
    ]},
    {label:'KIDS' ,  href: '#', subMenu: [
        {label: 'T-Shirts', href: '/kids-tshirts'},
        {label: 'Shorts', href: '/kids-shorts'},
        {label: 'Shoes', href: '/kids-shoes'},
        {label: 'Toys', href: '/kids-toys'}
    ]}
];

type Props = {};

export default function Navbar(props: Props){
    const { cart, wishlist } = useCart();
    
    const cartCount = cart.reduce((total, item) => total + (item.quantity || 1), 0);
    const wishlistCount = wishlist.length;

    const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

    const [showCart, setShowCart] = useState(false);
    const [showWishlist, setShowWishlist] = useState(false);

    const navIcons: NavbarIconType[] = [
      { icon: <FaUser />, label: 'Profile', href: '#', onClick: () => {} },
      { icon: <FaHeart />, label: `wishlist(${wishlistCount})` , href: '#', onClick: () => setShowWishlist(true) },
      { icon: <FaShoppingBag/>, label: `Cart(${cartCount})`, href: '#', onClick: () => setShowCart(true) },
    ];

    const handleDropdownToggle = (label: string) => {
    setActiveDropdown(activeDropdown === label ? null : label);
  };


    return(
        <nav className={styles.navbar}>
            {/*left */}
            <div className={styles.left}>
                <div className={styles.logo}>
                    <Image
                    src="/assets/logo1.jpg" 
                    alt = "shoppie stoppie logo"
                    width={100}
                    height={100}
                    />
                
                   <span className={styles.brandText}>Shoppie Stoppie</span>
                </div>
                <ul className={styles.links}>
                    {navLinks.map((link) => (
                        <NavbarLink key={link.label} link={link} isActive={activeDropdown === link.label}
                            onClick={() => handleDropdownToggle(link.label)}
                            onHoverIn={() => setActiveDropdown(link.label)}
                            onHoverOut={() => setActiveDropdown(null)}/>
                    ))}
                </ul>
            </div>

            {/*center */}
            <div className={styles.center}>
                <SearchBar />
            </div>

            {/*Right */}
            <div className={styles.right}>
                {navIcons.map((icon) => (
                    <div key={icon.label} onClick={icon.onClick} style={{ cursor: 'pointer' }}>
                        <NavbarIcon key={icon.label} icon={icon} />
                    </div>
                    
                ))}

            </div>
            {/*Cart and Wishlist Modal */}
            {showCart && <CartModal onClose={() => setShowCart(false)} />}
            {showWishlist && <WishlistModal onClose={() => setShowWishlist(false)} />}

        </nav>
        
    );
}   