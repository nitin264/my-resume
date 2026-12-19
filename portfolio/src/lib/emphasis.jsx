// Wraps figures such as "20%", "100+" or "6" in <strong> so they stand out
// inside a sentence, without using innerHTML.
const FIGURE = /(\d+(?:\.\d+)?[%+]?)/g;

export function withFigures(text) {
  return text.split(FIGURE).map((part, i) =>
    i % 2 === 1 ? <strong key={i}>{part}</strong> : part,
  );
}
