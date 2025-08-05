import { Product } from "../types/product";

export const products: Product[] = [
  {
    productId: 1,
    name: "Men's Cotton T-Shirt",
    description: "Comfortable cotton T-shirt for daily wear",
    imageUrl: "https://example.com/tshirt1.jpg",
    price: 499,
    ratings: 4.5,
    quantity: 1,
    
  },
  {
    productId: 2,
    name: "Men's Polo T-Shirt",
    description: "Stylish polo T-shirt with soft fabric",
    imageUrl: "https://example.com/tshirt2.jpg",
    price: 799,
    ratings: 4.2,
    quantity: 1,
  },
  {
    productId: 3,
    name: "Women's Casual Top",
    description: "Trendy casual top for women",
    imageUrl: "https://example.com/top1.jpg",
    price: 599,
    ratings: 4.3,
    quantity: 1,
  },
];