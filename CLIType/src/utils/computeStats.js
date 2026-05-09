export default function computeStats({ input, target, elapsedSeconds }) {
  const timeMinutes = Math.max(elapsedSeconds / 60, 1 / 60);
  const inputChars = input.length;
  const targetChars = target.length;
  let correctChars = 0;

  for (let i = 0; i < inputChars; i += 1) {
    if (input[i] === target[i]) {
      correctChars += 1;
    }
  }

  const accuracy = inputChars === 0 ? 100 : Math.round((correctChars / inputChars) * 100);
  const grossWpm = Math.round((inputChars / 5) / timeMinutes);
  const wpm = Math.max(grossWpm, 0);

  return {
    accuracy,
    wpm,
    correctChars,
    inputChars,
    targetChars,
  };
}
