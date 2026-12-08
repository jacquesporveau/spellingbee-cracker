# Spelling Bee Cracker

A command-line solver for the NYT Spelling Bee, written in TypeScript. Given the puzzle's letters, it lists every dictionary word that fits the rules.

## Requirements

- Node.js
- Yarn

## Getting started

```bash
yarn install
```

## Usage

```bash
yarn dev '<outer letters>' '<center letter>'
```

Example:

```bash
yarn dev 'acdeit' 'r'
```

The output includes every word that:

- is at least 4 letters long
- contains the center letter
- uses only the puzzle's 7 letters (letters can repeat)

The search time is printed with the results.

## Scripts

| Command      | Description                           |
| ------------ | ------------------------------------- |
| `yarn dev`   | Run the TypeScript source directly    |
| `yarn build` | Compile `src/` to `dist/`             |
| `yarn start` | Run the compiled build from `dist/`   |

## Limitations

The bundled dictionary (`dictionary.json`) is broader than the word list the Spelling Bee accepts, so results can include obscure words the puzzle won't count.
