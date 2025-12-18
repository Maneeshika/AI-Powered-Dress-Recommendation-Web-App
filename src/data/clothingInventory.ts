export interface ClothingItem {
  id: string;
  name: string;
  image: string;
  color: string;
  colorName: string;
  category: 'tops' | 'bottoms' | 'dresses' | 'accessories';
  price: number;
}

export const clothingInventory: ClothingItem[] = [
  // Warm tones
  {
    id: '1',
    name: 'Coral Silk Blouse',
    image: 'https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=400&h=500&fit=crop',
    color: '#FF6B6B',
    colorName: 'Coral',
    category: 'tops',
    price: 89,
  },
  {
    id: '2',
    name: 'Terracotta Linen Dress',
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=500&fit=crop',
    color: '#E07B53',
    colorName: 'Terracotta',
    category: 'dresses',
    price: 145,
  },
  {
    id: '3',
    name: 'Golden Hour Cardigan',
    image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=400&h=500&fit=crop',
    color: '#F4A460',
    colorName: 'Sandy Brown',
    category: 'tops',
    price: 110,
  },
  {
    id: '4',
    name: 'Peach Cashmere Sweater',
    image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400&h=500&fit=crop',
    color: '#FFCBA4',
    colorName: 'Peach',
    category: 'tops',
    price: 195,
  },
  // Cool tones
  {
    id: '5',
    name: 'Sapphire Evening Gown',
    image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=400&h=500&fit=crop',
    color: '#2E5A88',
    colorName: 'Sapphire',
    category: 'dresses',
    price: 320,
  },
  {
    id: '6',
    name: 'Lavender Silk Top',
    image: 'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=400&h=500&fit=crop',
    color: '#B8A9C9',
    colorName: 'Lavender',
    category: 'tops',
    price: 85,
  },
  {
    id: '7',
    name: 'Berry Wine Blazer',
    image: 'https://images.unsplash.com/photo-1591369822096-ffd140ec948f?w=400&h=500&fit=crop',
    color: '#722F37',
    colorName: 'Wine',
    category: 'tops',
    price: 215,
  },
  {
    id: '8',
    name: 'Dusty Rose Midi Skirt',
    image: 'https://images.unsplash.com/photo-1583496661160-fb5886a0afe3?w=400&h=500&fit=crop',
    color: '#D4A5A5',
    colorName: 'Dusty Rose',
    category: 'bottoms',
    price: 95,
  },
  // Neutral tones
  {
    id: '9',
    name: 'Ivory Linen Pants',
    image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400&h=500&fit=crop',
    color: '#FFFFF0',
    colorName: 'Ivory',
    category: 'bottoms',
    price: 125,
  },
  {
    id: '10',
    name: 'Olive Utility Jacket',
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=500&fit=crop',
    color: '#808000',
    colorName: 'Olive',
    category: 'tops',
    price: 175,
  },
  {
    id: '11',
    name: 'Charcoal Wool Coat',
    image: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=400&h=500&fit=crop',
    color: '#36454F',
    colorName: 'Charcoal',
    category: 'tops',
    price: 285,
  },
  {
    id: '12',
    name: 'Camel Knit Dress',
    image: 'https://images.unsplash.com/photo-1502716119720-b23a93e5fe1b?w=400&h=500&fit=crop',
    color: '#C19A6B',
    colorName: 'Camel',
    category: 'dresses',
    price: 165,
  },
  // More warm tones
  {
    id: '13',
    name: 'Rust Velvet Top',
    image: 'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=400&h=500&fit=crop',
    color: '#B7410E',
    colorName: 'Rust',
    category: 'tops',
    price: 98,
  },
  {
    id: '14',
    name: 'Amber Silk Scarf',
    image: 'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=400&h=500&fit=crop',
    color: '#FFBF00',
    colorName: 'Amber',
    category: 'accessories',
    price: 65,
  },
  // More cool tones
  {
    id: '15',
    name: 'Teal Wrap Dress',
    image: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400&h=500&fit=crop',
    color: '#008080',
    colorName: 'Teal',
    category: 'dresses',
    price: 155,
  },
  {
    id: '16',
    name: 'Plum Velvet Pants',
    image: 'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=400&h=500&fit=crop',
    color: '#8E4585',
    colorName: 'Plum',
    category: 'bottoms',
    price: 135,
  },
];
