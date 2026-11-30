// Shared reveal.js settings for both decks.
Reveal.initialize({
  hash: true,              // each slide gets its own URL (#/3)
  width: 1280,             // 16:9 slides
  height: 720,
  margin: 0.06,
  center: true,
  transition: 'fade',
  backgroundTransition: 'fade',
  slideNumber: 'c/t',      // "current / total" in the corner
  plugins: [RevealMarkdown, RevealNotes]
});
