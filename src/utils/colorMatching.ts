import { ClothingItem } from '@/data/clothingInventory';
import { SkinDepth, Undertone } from './skinToneAnalysis';

interface ColorRecommendation {
  colors: string[];
  avoid: string[];
  description: string;
}

/**
 * Color theory-based recommendations for different skin tone combinations
 */
const colorRecommendations: Record<SkinDepth, Record<Undertone, ColorRecommendation>> = {
  light: {
    warm: {
      colors: ['#FF6B6B', '#E07B53', '#F4A460', '#FFCBA4', '#C19A6B', '#B7410E', '#FFBF00', '#808000'],
      avoid: ['#2E5A88', '#722F37', '#36454F'],
      description: 'Warm, peachy, and golden tones complement your light warm skin beautifully. Coral, terracotta, and amber enhance your natural glow.',
    },
    cool: {
      colors: ['#2E5A88', '#B8A9C9', '#722F37', '#D4A5A5', '#8E4585', '#008080'],
      avoid: ['#F4A460', '#B7410E', '#FFBF00'],
      description: 'Cool, soft tones like sapphire, lavender, and dusty rose bring out the best in your light cool complexion.',
    },
    neutral: {
      colors: ['#FFFFF0', '#D4A5A5', '#008080', '#C19A6B', '#B8A9C9', '#36454F'],
      avoid: [],
      description: 'Lucky you! As a neutral undertone, you can wear both warm and cool colors. Soft, muted tones look especially elegant.',
    },
  },
  medium: {
    warm: {
      colors: ['#E07B53', '#B7410E', '#C19A6B', '#808000', '#FFCBA4', '#F4A460'],
      avoid: ['#B8A9C9', '#FFFFF0'],
      description: 'Rich, earthy tones like terracotta, rust, and olive enhance your medium warm skin tone beautifully.',
    },
    cool: {
      colors: ['#722F37', '#8E4585', '#2E5A88', '#008080', '#D4A5A5'],
      avoid: ['#FFBF00', '#F4A460'],
      description: 'Deep jewel tones and berry shades create stunning contrast with your medium cool complexion.',
    },
    neutral: {
      colors: ['#36454F', '#C19A6B', '#008080', '#D4A5A5', '#808000', '#722F37'],
      avoid: [],
      description: 'You have versatility with colors. Earth tones and mid-range saturated colors are your friends.',
    },
  },
  deep: {
    warm: {
      colors: ['#FFBF00', '#B7410E', '#E07B53', '#C19A6B', '#FF6B6B', '#F4A460'],
      avoid: ['#B8A9C9', '#D4A5A5'],
      description: 'Vibrant, warm colors like amber, rust, and coral create beautiful contrast against your deep warm skin.',
    },
    cool: {
      colors: ['#8E4585', '#2E5A88', '#722F37', '#008080', '#B8A9C9'],
      avoid: ['#FFCBA4', '#C19A6B'],
      description: 'Rich jewel tones like plum, sapphire, and teal are stunning against your deep cool complexion.',
    },
    neutral: {
      colors: ['#FFFFF0', '#36454F', '#722F37', '#008080', '#FFBF00', '#8E4585'],
      avoid: [],
      description: 'High contrast colors work beautifully for you. Both bright whites and deep darks are flattering.',
    },
  },
};

/**
 * Converts hex color to RGB
 */
function hexToRgb(hex: string): { r: number; g: number; b: number } | null {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16),
      }
    : null;
}

/**
 * Calculates color distance between two hex colors
 */
function colorDistance(hex1: string, hex2: string): number {
  const rgb1 = hexToRgb(hex1);
  const rgb2 = hexToRgb(hex2);
  
  if (!rgb1 || !rgb2) return Infinity;
  
  // Using weighted Euclidean distance for perceptual similarity
  const rDiff = rgb1.r - rgb2.r;
  const gDiff = rgb1.g - rgb2.g;
  const bDiff = rgb1.b - rgb2.b;
  
  return Math.sqrt(2 * rDiff * rDiff + 4 * gDiff * gDiff + 3 * bDiff * bDiff);
}

/**
 * Checks if a clothing item's color is recommended for the skin tone
 */
function isColorRecommended(itemColor: string, recommendedColors: string[]): boolean {
  // Check if the item color is close to any recommended color
  return recommendedColors.some((recColor) => colorDistance(itemColor, recColor) < 150);
}

/**
 * Checks if a clothing item's color should be avoided
 */
function shouldAvoidColor(itemColor: string, avoidColors: string[]): boolean {
  return avoidColors.some((avoidColor) => colorDistance(itemColor, avoidColor) < 100);
}

/**
 * Filters and scores clothing items based on skin tone compatibility
 */
export function getMatchingClothes(
  inventory: ClothingItem[],
  depth: SkinDepth,
  undertone: Undertone
): { items: ClothingItem[]; recommendation: ColorRecommendation } {
  const recommendation = colorRecommendations[depth][undertone];
  
  const scoredItems = inventory
    .map((item) => {
      let score = 50; // Base score
      
      if (isColorRecommended(item.color, recommendation.colors)) {
        score += 40;
      }
      
      if (shouldAvoidColor(item.color, recommendation.avoid)) {
        score -= 60;
      }
      
      return { item, score };
    })
    .filter((scored) => scored.score >= 50)
    .sort((a, b) => b.score - a.score);
  
  return {
    items: scoredItems.map((s) => s.item),
    recommendation,
  };
}
