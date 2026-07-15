import { useEffect } from 'react';

export function useKeyboardShortcut(key: string, callback: () => void, modifiers = { ctrl: false, shift: false, alt: false }) {
  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      if (event.key === key && event.ctrlKey === modifiers.ctrl && event.shiftKey === modifiers.shift && event.altKey === modifiers.alt) {
        event.preventDefault();
        callback();
      }
    };

    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [key, callback, modifiers]);
}
