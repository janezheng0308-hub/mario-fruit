export type FruitType = 'apple' | 'banana' | 'grape' | 'orange' | 'watermelon';

export const FRUITS: { type: FruitType; emoji: string }[] = [
  { type: 'apple', emoji: '🍎' },
  { type: 'banana', emoji: '🍌' },
  { type: 'grape', emoji: '🍇' },
  { type: 'orange', emoji: '🍊' },
  { type: 'watermelon', emoji: '🍉' },
];

export const NUMBERS = [1, 2, 3, 4, 5, 6];

const NUMBER_WORDS: Record<number, string> = {
  1: 'one',
  2: 'two',
  3: 'three',
  4: 'four',
  5: 'five',
  6: 'six',
};

export const constructSentence = (count: number, fruit: FruitType): string => {
  const countWord = NUMBER_WORDS[count];
  const isPlural = count > 1;
  
  // Simple pluralization logic for these specific fruits
  const fruitLabel = isPlural ? `${fruit}s` : fruit;
  
  const verb = isPlural ? 'are' : 'is';
  
  // Capitalize first letter
  const sentence = `There ${verb} ${countWord} ${fruitLabel}.`;
  
  return sentence;
};

export const getRandomItem = <T,>(arr: T[]): T => {
  return arr[Math.floor(Math.random() * arr.length)];
};