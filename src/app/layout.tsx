import "./globals.css";
import { Inter } from 'next/font/google';
import { Metadata } from "next";
import { CartProvider } from "../../context/cartContext";

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: "Shoppie Stoppie",
  description: "E-commerce App",
};

export default function RootLayout({children,}: Readonly<{children: React.ReactNode;}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <CartProvider>
        
           {children}
        
        </CartProvider>
        
       </body>
    </html>
  );
}
