import { useEffect } from "react";

interface ShortcutHandlers {
  onNew: () => void;
  onOpen: () => void;
  onSave: () => void;
  onSaveAs: () => void;
  onScaleUp: () => void;
  onScaleDown: () => void;
  onResetScale: () => void;
}

/**
 * Attaches keyboard shortcuts in the capture phase so they are intercepted
 * before Excalidraw's own keydown handlers can consume them.
 *
 * UI scale shortcuts use Ctrl+Shift to avoid colliding with Excalidraw's
 * canvas zoom (Ctrl+= / Ctrl+-) and reset-view (Ctrl+Shift+H).
 */
export function useKeyboardShortcuts(handlers: ShortcutHandlers) {
  useEffect(() => {
    const handle = (e: KeyboardEvent) => {
      if (!e.ctrlKey) return;

      // ── File shortcuts ─────────────────────────────────────────────────
      if (!e.shiftKey) {
        switch (e.key.toLowerCase()) {
          case "n":
            e.preventDefault();
            e.stopPropagation();
            handlers.onNew();
            return;
          case "o":
            e.preventDefault();
            e.stopPropagation();
            handlers.onOpen();
            return;
          case "s":
            e.preventDefault();
            e.stopPropagation();
            handlers.onSave();
            return;
        }
      }

      if (e.shiftKey) {
        switch (e.key.toLowerCase()) {
          case "s":
            e.preventDefault();
            e.stopPropagation();
            handlers.onSaveAs();
            return;
          // ── UI scale shortcuts ────────────────────────────────────────
          // Using Ctrl+Shift+= / Ctrl+Shift+- to avoid conflicts with
          // Excalidraw's canvas zoom (Ctrl+= / Ctrl+-)
          case "=":
          case "+":
            e.preventDefault();
            e.stopPropagation();
            handlers.onScaleUp();
            return;
          case "-":
          case "_":
            e.preventDefault();
            e.stopPropagation();
            handlers.onScaleDown();
            return;
          case "0":
            e.preventDefault();
            e.stopPropagation();
            handlers.onResetScale();
            return;
        }
      }
    };

    // capture: true ensures we run before Excalidraw's own listeners
    window.addEventListener("keydown", handle, { capture: true });
    return () =>
      window.removeEventListener("keydown", handle, { capture: true });
  }, [handlers]);
}
