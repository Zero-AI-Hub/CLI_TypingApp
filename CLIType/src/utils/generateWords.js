import WORDS from "./wordList.js";

const PUNCTUATION = [".", ",", "!", "?", ";", ":"];
const NUMBERS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];

function seededRandom(seed) {
  let value = seed % 2147483647;
  if (value <= 0) value += 2147483646;
  return () => {
    value = (value * 16807) % 2147483647;
    return (value - 1) / 2147483646;
  };
}

export default function generateWords(count, options = {}) {
  const { punctuation = false, numbers = false, seed, language = "en" } = options;
  const random = seed ? seededRandom(Number(seed)) : Math.random;
  const list = WORDS[language] || WORDS.en;
  const words = [];

  for (let i = 0; i < count; i += 1) {
    let word = list[Math.floor(random() * list.length)];
    if (numbers && random() > 0.7) {
      word += NUMBERS[Math.floor(random() * NUMBERS.length)];
    }
    if (punctuation && random() > 0.75) {
      word += PUNCTUATION[Math.floor(random() * PUNCTUATION.length)];
    }
    words.push(word);
  }

  return words.join(" ");
}
