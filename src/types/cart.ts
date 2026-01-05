export interface CartItem {
  roll: Roll;
  quantity: number;
}

export type Roll = {
  id: string;
  name: string;
  description: string;
  price: number;
  image?: string;
  ingredients: string[];
  category: string;
};