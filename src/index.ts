import { readFileSync } from "node:fs";

const TIME_LABEL = "Time spent searching";
const MIN_WORD_LENGTH = 4;

const dictionary: string[] = JSON.parse(
  readFileSync(new URL("../dictionary.json", import.meta.url), "utf8"),
);

const findWordsInEnglish = ({
  letters,
  specialLetter,
  words = dictionary,
}: {
  letters: string;
  specialLetter: string;
  words?: string[];
}): string[] => {
  const letterSet = new Set(letters);

  return words.filter((word) => {
    if (word.length < MIN_WORD_LENGTH || !word.includes(specialLetter)) {
      return false;
    }

    for (const char of word) {
      if (!(letterSet.has(char) || char === specialLetter)) {
        return false;
      }
    }

    return true;
  });
};

const [letters, specialLetter] = process.argv.slice(2);

if (!letters || !specialLetter) {
  console.error("Usage: yarn dev '<outer letters>' '<center letter>'");
  process.exit(1);
}

console.time(TIME_LABEL);
const result = findWordsInEnglish({ letters, specialLetter });
console.timeEnd(TIME_LABEL);

console.log(`\nResults:`, result);
