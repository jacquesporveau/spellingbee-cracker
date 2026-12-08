# Spelling Bee Cracker

A command-line solver for the NYT Spelling Bee. Given the puzzle's letters, it lists every dictionary word that fits the rules.

## Requirements

- Node.js (no other dependencies)

## Usage

```bash
node app.js '<outer letters>' '<center letter>'
```

Example:

```bash
node app.js 'acdeit' 'r'
```

The output includes every word that:

- is at least 4 letters long
- contains the center letter
- uses only the puzzle's 7 letters (letters can repeat)

The search time is printed with the results.

## Limitations

The bundled dictionary (`dictionary.json`) is broader than the word list the Spelling Bee accepts, so results can include obscure words the puzzle won't count.
