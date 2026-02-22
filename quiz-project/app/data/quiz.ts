export type PersonalityKey = 'bold-adventurer' | 'sweet-enthusiast' | 'night-owl';

export interface Personality {
  name: string;
  coffee: string;
  tagline: string;
  image: string;
}

export interface AnswerOption {
  emoji: string;
  text: string;
  personality: PersonalityKey;
}

export interface Question {
  question: string;
  options: AnswerOption[];
}

export const personalities: Record<PersonalityKey, Personality> = {
  'bold-adventurer': {
    name: 'Bold Adventurer',
    coffee: 'Double Espresso',
    tagline: 'You live for intensity',
    image: '/espresso.jpg',
  },
  'sweet-enthusiast': {
    name: 'Sweet Enthusiast',
    coffee: 'Caramel Latte',
    tagline: "Life's too short for bitter",
    image: '/caramel-latte.jpg',
  },
  'night-owl': {
    name: 'Night Owl',
    coffee: 'Red Eye',
    tagline: 'Sleep is optional',
    image: '/red-eye.jpg',
  },
};

export const questions: Question[] = [
  {
    question: 'Which Hogwarts house are you actually in?',
    options: [
      { emoji: '🦁', text: 'Gryffindor — charge in first, ask questions later', personality: 'bold-adventurer' },
      { emoji: '🦅', text: 'Ravenclaw — up at 3am researching something random', personality: 'night-owl' },
      { emoji: '🦡', text: 'Hufflepuff — brought snacks for everyone', personality: 'sweet-enthusiast' },
    ],
  },
  {
    question: 'Pick your Netflix binge strategy:',
    options: [
      { emoji: '⚡', text: 'One episode then straight to bed — I have discipline', personality: 'sweet-enthusiast' },
      { emoji: '🔥', text: '"Just one more" until it\'s 4am', personality: 'night-owl' },
      { emoji: '🎬', text: 'Started a new series before finishing the last one', personality: 'bold-adventurer' },
    ],
  },
  {
    question: "You're in a group chat. You are:",
    options: [
      { emoji: '😴', text: 'The one who replies the next morning with a 3am voice note', personality: 'night-owl' },
      { emoji: '🎉', text: 'The one sending memes and keeping energy up', personality: 'sweet-enthusiast' },
      { emoji: '💥', text: 'The one who suggests doing something actually wild', personality: 'bold-adventurer' },
    ],
  },
  {
    question: 'Your ideal Saturday looks like:',
    options: [
      { emoji: '🌙', text: 'Sleep until noon, stay up until 3am, repeat', personality: 'night-owl' },
      { emoji: '🍰', text: 'Brunch with friends, something sweet involved', personality: 'sweet-enthusiast' },
      { emoji: '🧗', text: 'Something that involves a waiver or an adrenaline rush', personality: 'bold-adventurer' },
    ],
  },
  {
    question: "Pick a fictional character you'd actually be friends with:",
    options: [
      { emoji: '🃏', text: 'The Joker — chaotic but fascinating', personality: 'bold-adventurer' },
      { emoji: '🧁', text: 'Leslie Knope — enthusiastic, brings treats', personality: 'sweet-enthusiast' },
      { emoji: '🦉', text: 'Hermione Granger — studying at midnight, always prepared', personality: 'night-owl' },
    ],
  },
];

export const tieBreaker: PersonalityKey[] = ['bold-adventurer', 'night-owl', 'sweet-enthusiast'];
