import scrapedData from "./products.json";
import { Product } from "../types/product";

// Add a type assertion so TypeScript knows the shape of the scraped data
const typedScrapedData = scrapedData as Array<{
  name: string;
  brand: string;
  price: number;
  originalPrice: number;
  discount: string;
  image: string;
  productUrl: string;
  category: string;
}>;

// Convert scraped data into your Product[] type
export const products: Product[] = typedScrapedData.map((p, index) => ({
  productId: index + 1,
  name: p.name,
  description: "No description available", 
  imageUrl: p.image,
  image: p.image, 
  price: Number(String(p.price).replace(/[₹,]/g, "")),
  ratings: 4.5,
  quantity: 1,
  category: "tshirts", 
  brand: p.brand,
  originalPrice: Number(String(p.originalPrice).replace(/[₹,]/g, "")),
  discount: String(p.discount),
}));
