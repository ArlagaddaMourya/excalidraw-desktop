import "./StatusBar.css";

interface StatusBarProps {
  currentPath: string | null;
  isDirty: boolean;
  uiScale: number;
}

export default function StatusBar({ currentPath, isDirty, uiScale }: StatusBarProps) {
  const displayPath = currentPath ?? "No file open";
  const scaleLabel = `UI ${Math.round(uiScale * 100)}%`;

  return (
    <footer className="statusbar" role="status" aria-live="polite">
      <span className="statusbar__path" title={currentPath ?? undefined}>
        {displayPath}
      </span>

      <span className="statusbar__spacer" />

      {isDirty && <span className="statusbar__unsaved">● Unsaved</span>}
      {!isDirty && currentPath && <span className="statusbar__saved">✓ Saved</span>}
      {!currentPath && <span className="statusbar__hint">Ctrl+S to save</span>}

      {/* Always show the current UI scale so user knows what zoom level they're at */}
      <span className="statusbar__scale" title="UI scale — View menu to change (Ctrl+Shift+= / −)">
        {scaleLabel}
      </span>
    </footer>
  );
}
