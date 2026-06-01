import { BMOMood } from '../state/bmoStore';

const moodAnimations: Record<BMOMood, string> = {
  idle: 'bmo-idle',
  bored: 'bmo-bored',
  happy: 'bmo-happy',
  sad: 'bmo-sad',
  excited: 'bmo-excited',
  angry: 'bmo-angry',
};

export const getAnimationClass = (mood: BMOMood): string => {
  return moodAnimations[mood] || 'bmo-idle';
};

export const getMoodMessage = (mood: BMOMood): string => {
  const messages: Record<BMOMood, string> = {
    idle: 'BMO is ready to play!',
    bored: 'BMO is bored... Want to see a hologram of Finn and Jake?',
    happy: 'Wheee! This is fun!',
    sad: 'BMO is sad...',
    excited: 'Oh my glob! That is exciting!',
    angry: 'BMO is angry!',
  };
  return messages[mood];
};
