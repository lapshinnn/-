import { Product } from './product';

export interface Category {
  id: string;
  name: string;
  description: string;
  image: string;
  products: Product[];
}

export interface CategoryCreate {
  name: string;
  description: string;
  image: string;
}

export interface CategoryUpdate {
  name?: string;
  description?: string;
  image?: string;
}