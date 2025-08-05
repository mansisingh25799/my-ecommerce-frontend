import React from "react";
import Link from "next/link";
import { NavbarLinkType } from "../../types/product";
import styles from './Navbar.module.css';

type NavbarLinkProps = {
    link: NavbarLinkType
    isActive: boolean;
    onClick: () => void;
    onHoverIn: () => void;
    onHoverOut: () => void;

}

export default function NavbarLink({link, isActive, onClick, onHoverIn, onHoverOut}: NavbarLinkProps){
    return(
        <li className={styles.navItem} onClick = {onClick} onMouseEnter={onHoverIn} onMouseLeave={onHoverOut}>
            <Link href={link.href}>{link.label}</Link>
            {isActive && link.subMenu && (
                <ul className={styles.dropdown}>
                    {link.subMenu.map((item: {label: string, href: string}) => (
                        <li key={item.href} className={styles.dropdownItem}>
                            <Link href={item.href}>{item.label}</Link>
                        </li>
                    ))}
                </ul>
            )}

        </li>
    );

}