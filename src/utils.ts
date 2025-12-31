import { Participant } from "./types";

// Fisher-Yates shuffle
export const shuffleArray = <T>(array: T[]): T[] => {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
};

// Derangement shuffle (no one gets their own gift)
export const getDerangement = (
  participants: Participant[]
): Map<number, number> => {
  const ids = participants.map((p) => p.id);
  let shuffledIds = shuffleArray(ids);

  // Keep shuffling until no one matches their own ID
  let isValid = false;
  while (!isValid) {
    isValid = true;
    for (let i = 0; i < ids.length; i++) {
      if (ids[i] === shuffledIds[i]) {
        isValid = false;
        shuffledIds = shuffleArray(ids);
        break;
      }
    }
  }

  const assignment = new Map<number, number>();
  for (let i = 0; i < ids.length; i++) {
    assignment.set(ids[i], shuffledIds[i]);
  }
  return assignment;
};
