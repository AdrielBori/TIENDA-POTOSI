
export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  badge?: string;
}

export type Category = 'Todo' | 'Almacén' | 'Comidas' | 'Bebidas' | 'Regalería';

export interface Banner {
  id: string;
  title: string;
  description: string;
  image: string;
  buttonText: string;
  category: Category;
}
