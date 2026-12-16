"use client";

import { useEffect, useState } from "react";

export default function Typewriter({ phrases = [] }) {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!phrases.length) return;
    const current = phrases[phraseIndex % phrases.length];

    let delay = deleting ? 36 : 68;
    if (!deleting && charIndex === current.length) {
      delay = 1500;
    } else if (deleting && charIndex === 0) {
      delay = 280;
    }

    const timer = setTimeout(() => {
      if (!deleting && charIndex < current.length) {
        setCharIndex((c) => c + 1);
      } else if (!deleting && charIndex === current.length) {
        setDeleting(true);
      } else if (deleting && charIndex > 0) {
        setCharIndex((c) => c - 1);
      } else {
        setDeleting(false);
        setPhraseIndex((p) => (p + 1) % phrases.length);
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [phrases, phraseIndex, charIndex, deleting]);

  const currentText = phrases.length
    ? phrases[phraseIndex % phrases.length].slice(0, charIndex)
    : "";

  return (
    <span className="typewriter" aria-live="polite">
      <span className="typewriter-prefix">&gt;</span>
      <span>{currentText}</span>
      <span className="typewriter-cursor" aria-hidden="true" />
    </span>
  );
}
