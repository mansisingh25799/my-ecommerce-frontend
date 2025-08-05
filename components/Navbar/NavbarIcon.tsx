import Link from "next/link";
import styles from './Navbar.module.css';
import { NavbarIconType } from "../../types/product";

type NavbarIconProps = {
    icon: NavbarIconType
}

export default function({icon}: NavbarIconProps){
    return(
        <Link href={icon.href} className={styles.navIcon}>
            <span>{icon.icon}</span>
            <span>{icon.label}</span>
        </Link>
    );
}