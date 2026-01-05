import type { Roll } from '../types/roll';

export const mockRolls: Roll[] = [
  {
    id: '1',
    name: 'California Roll',
    description: 'Imitation crab, avocado, and cucumber',
    price: 8.99,
    image: 'https://picsum.photos/300/200',
    ingredients: ['crab', 'avocado', 'cucumber', 'rice', 'seaweed'],
    category: 'vegetarian'
  },
  {
    id: '2',
    name: 'Spicy Tuna Roll',
    description: 'Fresh tuna with spicy mayo and cucumber',
    price: 10.99,
    image: 'https://picsum.photos/300/200',
    ingredients: ['tuna', 'spicy mayo', 'cucumber', 'rice', 'seaweed'],
    category: 'spicy'
  },
  {
    id: '3',
    name: 'Salmon Avocado Roll',
    description: 'Fresh salmon and avocado with sesame seeds',
    price: 11.99,
    image: 'https://picsum.photos/300/200',
    ingredients: ['salmon', 'avocado', 'sesame seeds', 'rice', 'seaweed'],
    category: 'premium'
  },
  {
    id: '4',
    name: 'Vegetable Tempura Roll',
    description: 'Tempura fried vegetables with eel sauce',
    price: 9.99,
    image: 'https://picsum.photos/300/200',
    ingredients: ['tempura vegetables', 'eel sauce', 'rice', 'seaweed'],
    category: 'vegetarian'
  },
  {
    id: '5',
    name: 'Rainbow Roll',
    description: 'Crab stick with avocado and assorted fish on top',
    price: 12.99,
    image: 'https://picsum.photos/300/200',
    ingredients: ['crab', 'avocado', 'assorted fish', 'rice', 'seaweed'],
    category: 'premium'
  },
  {
    id: '6',
    name: 'Dragon Roll',
    description: 'Eel and avocado with eel sauce',
    price: 13.99,
    image: 'https://picsum.photos/300/200',
    ingredients: ['eel', 'avocado', 'eel sauce', 'rice', 'seaweed'],
    category: 'premium'
  }
];