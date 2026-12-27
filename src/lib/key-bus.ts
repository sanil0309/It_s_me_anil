/** Tiny event bus between the typed program, the visitor's real keyboard and the 3D keyboard. */
type Listener = (code: string) => void;
const listeners = new Set<Listener>();

export const keyBus = {
  press(code: string) {
    listeners.forEach((fn) => fn(code));
  },
  subscribe(fn: Listener) {
    listeners.add(fn);
    return () => {
      listeners.delete(fn);
    };
  },
};

const punctuation: Record<string, string> = {
  " ": "Space", "\n": "Enter", "#": "Digit3", "<": "Comma", ">": "Period", ".": "Period", ",": "Comma",
  "(": "Digit9", ")": "Digit0", "{": "BracketLeft", "}": "BracketRight", "[": "BracketLeft", "]": "BracketRight",
  "*": "Digit8", "=": "Equal", "+": "Equal", '"': "Quote", "'": "Quote", ";": "Semicolon", ":": "Semicolon",
  "%": "Digit5", "\\": "Backslash", "&": "Digit7",
};

export function charToCode(char: string): string | undefined {
  if (/[a-z]/i.test(char)) return `Key${char.toUpperCase()}`;
  if (/\d/.test(char)) return `Digit${char}`;
  return punctuation[char];
}
