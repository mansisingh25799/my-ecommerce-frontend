'use client';

import React, { useState, useEffect, useRef } from "react";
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
import Link from "next/link";




const navLinks: NavbarLinkType[] = [
    {label:'MEN' ,  href: '#', subMenu: [
        {label: 'T-Shirts', href: '/category/tshirts'},
        {label: 'Jeans', href: '/category/jeans'},
        {label: 'Shirts', href: '/category/shirts'},
        {label: 'Jackets', href: '/category/jackets'}
    ]},
    {label:'WOMEN' ,  href: '#', subMenu: [
        {label: 'Dresses', href: '/category/dresses'},
        {label: 'Tops', href: '/category/tops'},
        {label: 'Skirts', href: '/category/skirts'},
        {label: 'Handbags', href: '/category/handbags'}
    ]},
    {label:'KIDS' ,  href: '#', subMenu: [
        {label: 'T-Shirts', href: '/category/kid_tshirts'},
        {label: 'Shorts', href: '/category/kid_shorts'},
        {label: 'Shoes', href: '/category/kid_shoes'},
        {label: 'Toys', href: '/category/kid_toys'}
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
    const [showProfileMenu, setShowProfileMenu] = useState(false);
    
    const profileMenuRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        profileMenuRef.current &&
        !profileMenuRef.current.contains(event.target as Node)
      ) {
        setShowProfileMenu(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

    const navIcons: NavbarIconType[] = [
      { icon: <FaUser />, label: 'Profile', href: '#', onClick: () => setShowProfileMenu((prev) => !prev), },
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
                <Link href="/" style={{ textDecoration: "none", color: "inherit" }}>
                    <div className={styles.logo} style={{ cursor: "pointer" }}>
                        <Image
                            src="/assets/logo1.jpg"
                            alt="shoppie stoppie logo"
                            width={100}
                            height={100}
                        />
                        <span className={styles.brandText}>Shoppie Stoppie</span>
                    </div>
                </Link>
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
            <div className={styles.right} ref={profileMenuRef}>
                {navIcons.map((icon) => (
                    <div key={icon.label} onClick={icon.onClick} style={{ cursor: 'pointer', position: "relative" }}>
                        <NavbarIcon key={icon.label} icon={icon} />

                        {/* Profile Dropdown */}
                        {icon.label === "Profile" && showProfileMenu && (
                            <div className={styles.profileDropdown}>
                                <Link href="/login" onClick={() => setShowProfileMenu(false)}>Login</Link>
                                <Link href="/register" onClick={() => setShowProfileMenu(false)}>Register</Link>
                            </div>
                        )}
                    </div>
                    
                ))}

            </div>
            {/*Cart and Wishlist Modal */}
            {showCart && <CartModal onClose={() => setShowCart(false)} />}
            {showWishlist && <WishlistModal onClose={() => setShowWishlist(false)} />}

        </nav>
        
    );
}   