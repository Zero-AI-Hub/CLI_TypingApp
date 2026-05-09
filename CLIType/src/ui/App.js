import React, { useMemo, useState } from "react";
import { Box, Text } from "ink";
import TypingTest from "./TypingTest.js";

const themes = {
  mono: {
    accent: "cyan",
    subtle: "gray",
    error: "red",
    success: "green",
  },
  ember: {
    accent: "orange",
    subtle: "gray",
    error: "red",
    success: "yellow",
  },
};

export default function App({ options }) {
  const e = React.createElement;
  const theme = themes[options.theme] ?? themes.mono;
  const [settings, setSettings] = useState({
    mode: options.mode,
    language: options.language,
    punctuation: options.punctuation,
    numbers: options.numbers,
    time: parseInt(options.time, 10),
    words: parseInt(options.words, 10),
  });

  const meta = useMemo(
    () =>
      [
        `mode:${settings.mode}`,
        `lang:${settings.language}`,
        settings.punctuation ? "punctuation" : "no-punct",
        settings.numbers ? "numbers" : "no-numbers",
        settings.mode === "time" ? `time:${settings.time}s` : `words:${settings.words}`,
      ].join("  "),
    [settings]
  );

  return e(
    Box,
    { flexDirection: "column", padding: 1 },
      e(Box, { marginBottom: 1 }, e(Text, { color: theme.accent }, "Cly Type")),
    e(Box, { marginBottom: 1 }, e(Text, { color: theme.subtle }, meta)),
    e(TypingTest, { settings, setSettings, theme })
  );
}
