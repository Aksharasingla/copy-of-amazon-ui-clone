
export interface Product {
  id: string;
  title: string;
  price: number;
  rating: number;
  image: string;
  category: string;
  description: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface User {
  email: string;
  name: string;
}

export interface State {
  cart: CartItem[];
  user: User | null;
  darkMode: boolean;
  searchQuery: string;
}

export type Action =
  | { type: 'ADD_TO_CART'; item: Product }
  | { type: 'REMOVE_FROM_CART'; id: string }
  | { type: 'UPDATE_QUANTITY'; id: string; quantity: number }
  | { type: 'SET_USER'; user: User | null }
  | { type: 'TOGGLE_DARK_MODE' }
  | { type: 'SET_SEARCH_QUERY'; query: string }
  | { type: 'CLEAR_CART' };
