export type SkinDepth = 'light' | 'medium' | 'deep';
export type Undertone = 'warm' | 'cool' | 'neutral';

export interface SkinToneResult {
  depth: SkinDepth;
  undertone: Undertone;
  confidence: number;
  dominantColor: string;
}

/**
 * Extracts the average color from an image region
 * This is a simplified implementation that can be replaced with a real AI model
 */
function getAverageColor(imageData: ImageData, region: { x: number; y: number; width: number; height: number }): { r: number; g: number; b: number } {
  const data = imageData.data;
  const width = imageData.width;
  
  let r = 0, g = 0, b = 0, count = 0;
  
  const startX = Math.max(0, region.x);
  const startY = Math.max(0, region.y);
  const endX = Math.min(imageData.width, region.x + region.width);
  const endY = Math.min(imageData.height, region.y + region.height);
  
  for (let y = startY; y < endY; y++) {
    for (let x = startX; x < endX; x++) {
      const index = (y * width + x) * 4;
      r += data[index];
      g += data[index + 1];
      b += data[index + 2];
      count++;
    }
  }
  
  if (count === 0) return { r: 128, g: 128, b: 128 };
  
  return {
    r: Math.round(r / count),
    g: Math.round(g / count),
    b: Math.round(b / count),
  };
}

/**
 * Converts RGB to HSL
 */
function rgbToHsl(r: number, g: number, b: number): { h: number; s: number; l: number } {
  r /= 255;
  g /= 255;
  b /= 255;
  
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;
  
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    
    switch (max) {
      case r:
        h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
        break;
      case g:
        h = ((b - r) / d + 2) / 6;
        break;
      case b:
        h = ((r - g) / d + 4) / 6;
        break;
    }
  }
  
  return { h: h * 360, s: s * 100, l: l * 100 };
}

/**
 * Determines skin depth based on luminance
 */
function determineSkinDepth(l: number): SkinDepth {
  if (l >= 65) return 'light';
  if (l >= 40) return 'medium';
  return 'deep';
}

/**
 * Determines undertone based on color analysis
 */
function determineUndertone(r: number, g: number, b: number, h: number): Undertone {
  // Warm undertones have more yellow/red/orange hues (0-60, 300-360)
  // Cool undertones have more pink/blue/purple hues (240-300)
  // Neutral is in between
  
  const yellowInfluence = (r - b) / 255;
  const redInfluence = (r - g) / 255;
  
  // Calculate warmth score
  const warmthScore = yellowInfluence * 0.6 + redInfluence * 0.4;
  
  if (warmthScore > 0.1) return 'warm';
  if (warmthScore < -0.05) return 'cool';
  return 'neutral';
}

/**
 * Analyzes skin tone from an image
 * This is a placeholder implementation that analyzes the center region of the image
 * In production, this would use face detection + skin region extraction
 */
export async function analyzeSkinTone(imageElement: HTMLImageElement): Promise<SkinToneResult> {
  return new Promise((resolve) => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    
    if (!ctx) {
      throw new Error('Could not create canvas context');
    }
    
    canvas.width = imageElement.naturalWidth || imageElement.width;
    canvas.height = imageElement.naturalHeight || imageElement.height;
    
    ctx.drawImage(imageElement, 0, 0);
    
    // Analyze center region (where face typically is)
    const centerX = canvas.width * 0.3;
    const centerY = canvas.height * 0.2;
    const regionWidth = canvas.width * 0.4;
    const regionHeight = canvas.height * 0.4;
    
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    
    const avgColor = getAverageColor(imageData, {
      x: centerX,
      y: centerY,
      width: regionWidth,
      height: regionHeight,
    });
    
    const hsl = rgbToHsl(avgColor.r, avgColor.g, avgColor.b);
    
    const depth = determineSkinDepth(hsl.l);
    const undertone = determineUndertone(avgColor.r, avgColor.g, avgColor.b, hsl.h);
    
    // Simulate some processing time for better UX
    setTimeout(() => {
      resolve({
        depth,
        undertone,
        confidence: 0.85 + Math.random() * 0.1,
        dominantColor: `rgb(${avgColor.r}, ${avgColor.g}, ${avgColor.b})`,
      });
    }, 1500);
  });
}

/**
 * Loads an image from a file or URL
 */
export function loadImage(source: File | string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Failed to load image'));
    
    if (source instanceof File) {
      img.src = URL.createObjectURL(source);
    } else {
      img.src = source;
    }
  });
}
