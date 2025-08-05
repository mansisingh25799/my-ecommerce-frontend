import { ReactNode } from "react"

export type Product = {
    
    productId: number
    name: string
    description: string
    imageUrl: string
    price: number
    ratings?: number
    cartCount?: number
    quantity?: number;
    category?: string;
    brand?: string;
    originalPrice?: number;
    discount?: string;
    
    
    

}

export type NavbarSubMenuItem = {
  label: string;
  href: string;
};

export type NavbarLinkType = {
  label: string;
  href: string;
  subMenu?: NavbarSubMenuItem[];
};

export type NavbarIconType = {
  icon: ReactNode; // could be emoji or URL for now
  label: string;
  href: string;
  onClick?: () => void;
};

export type CartProduct = Product & {
    quantity: number;
}