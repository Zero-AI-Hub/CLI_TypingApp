import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Box, Text, useInput } from "ink";
import generateWords from "../utils/generateWords.js";
import computeStats from "../utils/computeStats.js";

const TIME_CHOICES = [15, 30, 60, 90, 120];
const WORD_CHOICES = [10, 25, 50, 100, 200];

export default function TypingTest({ settings, setSettings, theme }) {
  const e = React.createElement;
  const [startedAt, setStartedAt] = useState(null);
  const [endedAt, setEndedAt] = useState(null);
  const [input, setInput] = useState("");
  const [cursor, setCursor] = useState(0);
  const [running, setRunning] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuIndex, setMenuIndex] = useState(0);
  const [target, setTarget] = useState(() =>
    generateWords(parseInt(settings.words, 10), {
      punctuation: settings.punctuation,
      numbers: settings.numbers,
      seed: settings.seed,
      language: settings.language,
    })
  );

  const timeLimit = useMemo(() => parseInt(settings.time, 10), [settings.time]);

  const shouldEnd = useCallback(
    (currentInput, currentCursor) => {
      if (settings.mode === "time") {
        if (!startedAt) {
          return false;
        }
        const elapsed = (Date.now() - startedAt) / 1000;
        return elapsed >= timeLimit;
      }
      return currentCursor >= target.length;
    },
    [settings.mode, startedAt, timeLimit, target.length]
  );

  const reset = useCallback(() => {
    setStartedAt(null);
    setEndedAt(null);
    setInput("");
    setCursor(0);
    setRunning(true);
    setTarget(
      generateWords(parseInt(settings.words, 10), {
        punctuation: settings.punctuation,
        numbers: settings.numbers,
        seed: settings.seed,
        language: settings.language,
      })
    );
  }, [settings.words, settings.punctuation, settings.numbers, settings.seed, settings.language]);

  const menuItems = useMemo(
    () => [
      { id: "resume", label: "Resume" },
      { id: "restart", label: "Restart" },
      { id: "words", label: "Words mode" },
      { id: "time", label: "Time mode" },
      { id: "nextTime", label: `Time: ${settings.time}s` },
      { id: "nextWords", label: `Words: ${settings.words}` },
      { id: "nextLanguage", label: `Language: ${settings.language}` },
      { id: "togglePunct", label: settings.punctuation ? "Punctuation: on" : "Punctuation: off" },
      { id: "toggleNumbers", label: settings.numbers ? "Numbers: on" : "Numbers: off" },
      { id: "quit", label: "Quit" },
    ],
    [settings.time, settings.words, settings.language, settings.punctuation, settings.numbers]
  );

  const applyMenuAction = useCallback(
    (actionId) => {
      if (actionId === "resume") {
        setMenuOpen(false);
        setRunning(true);
        return;
      }
      if (actionId === "restart") {
        setMenuOpen(false);
        reset();
        return;
      }
      if (actionId === "words") {
        setSettings((prev) => ({ ...prev, mode: "words" }));
        setMenuOpen(false);
        reset();
        return;
      }
      if (actionId === "time") {
        setSettings((prev) => ({ ...prev, mode: "time" }));
        setMenuOpen(false);
        reset();
        return;
      }
      if (actionId === "togglePunct") {
        setSettings((prev) => ({ ...prev, punctuation: !prev.punctuation }));
        reset();
        return;
      }
      if (actionId === "toggleNumbers") {
        setSettings((prev) => ({ ...prev, numbers: !prev.numbers }));
        reset();
        return;
      }
      if (actionId === "quit") {
        process.exit(0);
      }
    },
    [reset, setSettings]
  );

  const cycleSetting = useCallback(
    (actionId, direction) => {
      if (actionId === "nextTime") {
        setSettings((prev) => {
          const idx = TIME_CHOICES.indexOf(prev.time);
          const next = TIME_CHOICES[(idx + direction + TIME_CHOICES.length) % TIME_CHOICES.length];
          return { ...prev, time: next };
        });
        reset();
        return;
      }
      if (actionId === "nextWords") {
        setSettings((prev) => {
          const idx = WORD_CHOICES.indexOf(prev.words);
          const next = WORD_CHOICES[(idx + direction + WORD_CHOICES.length) % WORD_CHOICES.length];
          return { ...prev, words: next };
        });
        reset();
        return;
      }
      if (actionId === "nextLanguage") {
        setSettings((prev) => ({ ...prev, language: prev.language === "en" ? "es" : "en" }));
        reset();
      }
    },
    [reset, setSettings]
  );

  useInput((char, key) => {
    if (key.escape) {
      setMenuOpen((prev) => {
        const next = !prev;
        if (next) {
          setRunning(false);
        }
        return next;
      });
      return;
    }

    if (menuOpen) {
      if (key.upArrow || char === "k") {
        setMenuIndex((value) => (value - 1 + menuItems.length) % menuItems.length);
        return;
      }
      if (key.downArrow || char === "j") {
        setMenuIndex((value) => (value + 1) % menuItems.length);
        return;
      }
      if (char === "h") {
        const actionId = menuItems[menuIndex].id;
        cycleSetting(actionId, -1);
        return;
      }
      if (char === "l") {
        const actionId = menuItems[menuIndex].id;
        cycleSetting(actionId, 1);
        return;
      }
      if (key.return) {
        applyMenuAction(menuItems[menuIndex].id);
        return;
      }
      return;
    }

    if (key.return) {
      reset();
      return;
    }

    if (!running || endedAt) {
      return;
    }

    if (!startedAt) {
      setStartedAt(Date.now());
    }

    if (key.backspace || key.delete) {
      if (cursor === 0) {
        return;
      }
      setInput((value) => value.slice(0, -1));
      setCursor((value) => Math.max(0, value - 1));
      return;
    }

    if (!char) {
      return;
    }

    setInput((value) => value + char);
    setCursor((value) => value + 1);
  });

  useEffect(() => {
    if (endedAt) {
      return;
    }

    const hasEnded = shouldEnd(input, cursor);
    if (hasEnded) {
      setEndedAt(Date.now());
      setRunning(false);
    }
  }, [cursor, endedAt, input, shouldEnd]);

  const elapsed = useMemo(() => {
    if (!startedAt) {
      return 0;
    }
    const end = endedAt ?? Date.now();
    return (end - startedAt) / 1000;
  }, [startedAt, endedAt]);

  const stats = useMemo(
    () => computeStats({ input, target, elapsedSeconds: elapsed }),
    [input, target, elapsed]
  );

  const targetWords = useMemo(() => target.split(" "), [target]);
  const typedWords = useMemo(() => input.split(" "), [input]);

  const renderWords = useMemo(
    () =>
      targetWords.map((word, wordIndex) => {
        const typedWord = typedWords[wordIndex] ?? "";
        return e(
          Box,
          { key: `${word}-${wordIndex}`, marginRight: 1 },
          word.split("").map((char, charIndex) => {
            const overallIndex = targetWords
              .slice(0, wordIndex)
              .reduce((acc, w) => acc + w.length + 1, 0) + charIndex;
            const typed = input[overallIndex];
            const correct = typed === char;
            const isCursor = overallIndex === cursor;
            let color = theme.subtle;
            if (typed) {
              color = correct ? theme.success : theme.error;
            }
            return e(Text, { key: `${wordIndex}-${charIndex}`, color, inverse: isCursor }, char);
          })
        );
      }),
    [e, input, cursor, targetWords, typedWords, theme.subtle, theme.success, theme.error]
  );

  return e(
    Box,
    { flexDirection: "column" },
    e(
      Box,
      { marginBottom: 1 },
      e(
        Text,
        { color: theme.subtle },
        `WPM ${stats.wpm}  Acc ${stats.accuracy}%  Time ${elapsed.toFixed(1)}s`
      )
    ),
    e(
      Box,
      { flexDirection: "row", flexWrap: "wrap", paddingLeft: 1, paddingRight: 1 },
      renderWords
    ),
    menuOpen
      ? e(
          Box,
          { marginTop: 1, flexDirection: "column" },
          menuItems.map((item, index) =>
            e(
              Text,
              {
                key: item.id,
                color: index === menuIndex ? theme.accent : theme.subtle,
                inverse: index === menuIndex,
              },
              item.label
            )
          )
        )
      : endedAt
      ? e(
          Box,
          { marginTop: 1 },
          e(
            Text,
            { color: theme.accent },
            `Finished! WPM ${stats.wpm}, Accuracy ${stats.accuracy}% — Press Enter to restart.`
          )
        )
      : e(
          Box,
          { marginTop: 1 },
          e(
            Text,
            { color: theme.subtle },
            "Esc menu, Enter restart, Ctrl+C quit. Menu: j/k move, h/l adjust, Enter select, Esc close."
          )
        )
  );
}
