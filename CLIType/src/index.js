#!/usr/bin/env node
import { Command } from "commander";
import React from "react";
import { render } from "ink";
import App from "./ui/App.js";

const program = new Command();

program
  .name("cly-type")
  .description("Cly Type: a fast typing test for the terminal")
  .option("-m, --mode <mode>", "words | quotes | time | custom", "words")
  .option("-t, --time <seconds>", "test duration in seconds", "30")
  .option("-w, --words <count>", "word count", "50")
  .option("-l, --language <code>", "language code", "en")
  .option("-p, --punctuation", "enable punctuation", false)
  .option("-n, --numbers", "enable numbers", false)
  .option("-s, --seed <number>", "deterministic seed")
  .option("--theme <name>", "theme name", "mono")
  .option("--stats", "show recent stats and exit", false)
  .parse(process.argv);

const options = program.opts();

render(React.createElement(App, { options }));
