import type { CardItem } from '../types/card-item';

/**
 * Generates random HSL color for each card
 * HSL(0-360, 70% saturation, 60% lightness) = vibrant but balanced colors
 */
export function randomColor(): string {
  const hue = Math.floor(Math.random() * 360);
  return `hsl(${hue} 70% 60%)`;
}

/**
 * Creates array of cards with unique IDs and random colors
 * Called once on component mount
 */
export function createCards(total: number): CardItem[] {
  return Array.from({ length: total }, (_, index) => ({
    id: `card-${index + 1}`, // Stable IDs: card-1, card-2, etc.
    color: randomColor(), // Each card gets unique color forever
  }));
}
