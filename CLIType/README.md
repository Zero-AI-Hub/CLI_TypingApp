# Monkeytype CLI

Monkeytype, in your terminal. A fast, minimal typing test built for the command line.

![demo](./assets/demo.gif)

## Highlights
- Instant start, no accounts or setup required
- Clean monospace UI with live WPM, accuracy, and timer
- Multiple modes: words, quotes, time, and custom
- Local history and stats, exportable as JSON

## Install
Choose one of the following:

```sh
# with npm
npm install -g monkeytype-cli

# with bun
bun install -g monkeytype-cli
```

## Quick Start
```sh
monkeytype
```

By default, the CLI launches a 30 second words test.

## Usage
```sh
monkeytype [options]
```

## Options
- `-m, --mode <mode>`: `words`, `quotes`, `time`, `custom`
- `-t, --time <seconds>`: set test duration (time mode)
- `-w, --words <count>`: set word count (words mode)
- `-q, --quote <id|random>`: load a specific or random quote
- `-l, --language <code>`: set word list language
- `-p, --punctuation`: enable punctuation
- `-n, --numbers`: enable numbers
- `-s, --seed <number>`: deterministic test seed
- `--theme <name>`: UI theme
- `--no-sound`: disable keystroke and result sounds
- `--stats`: show recent stats and exit
- `-h, --help`: show help

## Examples
```sh
# 60 second time test
monkeytype --mode time --time 60

# 100 word test with punctuation
monkeytype --mode words --words 100 --punctuation

# Random quote in Spanish
monkeytype --mode quotes --language es --quote random

# Deterministic custom test
monkeytype --mode custom --seed 42
```

## Keybindings
- `Esc`: pause
- `Enter`: restart
- `Tab`: toggle stats panel
- `Ctrl+C`: quit

## Configuration
Create a config file at `~/.config/monkeytype/config.json`:

```json
{
  "mode": "words",
  "time": 30,
  "words": 50,
  "language": "en",
  "punctuation": false,
  "numbers": false,
  "theme": "mono"
}
```

## Data
- History stored at `~/.config/monkeytype/history.json`
- Export results: `monkeytype --stats --export ./results.json`

## Development
```sh
git clone https://github.com/your-org/monkeytype-cli.git
cd monkeytype-cli
bun install
bun run dev
```

## License
MIT
