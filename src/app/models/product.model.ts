export interface Product {
  id: number;
  name: string;
  description: string;
  longDescription?: string;
  price: number;
  image: string;
  category: string;
  ingredients?: string[];
  benefits?: string[];
  presentation?: string;
  usage?: string;
}