import { useState, useEffect, useCallback } from "react";
import type { AppTheme } from "../App";
import "./MenuBar.css";

interface MenuBarProps {
  fileName: string;
  isDirty: boolean;
  uiScale: number;
  theme: AppTheme;
  // File
  onNew: () => void;
  onOpen: () => void;
  onSave: () => void;
  onSaveAs: () => void;
  onExportPng: () => void;
  onExportSvg: () => void;
  onExportJson: () => void;
  // Edit
  onUndo: () => void;
  onRedo: () => void;
  onSelectAll: () => void;
  onClearCanvas: () => void;
  // View
  onScaleUp: () => void;
  onScaleDown: () => void;
  onResetScale: () => void;
  onToggleTheme: () => void;
  // Help
  onShowShortcuts: () => void;
  onShowAbout: () => void;
}

type MenuId = "file" | "edit" | "view" | "help" | null;

export default function MenuBar({
  fileName,
  isDirty,
  uiScale,
  theme,
  onNew, onOpen, onSave, onSaveAs, onExportPng, onExportSvg, onExportJson,
  onUndo, onRedo, onSelectAll, onClearCanvas,
  onScaleUp, onScaleDown, onResetScale, onToggleTheme,
  onShowShortcuts, onShowAbout,
}: MenuBarProps) {
  const [openMenu, setOpenMenu] = useState<MenuId>(null);

  useEffect(() => {
    if (!openMenu) return;
    const close = () => setOpenMenu(null);
    window.addEventListener("click", close);
    window.addEventListener("blur", close);
    return () => {
      window.removeEventListener("click", close);
      window.removeEventListener("blur", close);
    };
  }, [openMenu]);

  const toggle = useCallback((id: MenuId, e: React.MouseEvent) => {
    e.stopPropagation();
    setOpenMenu((prev) => (prev === id ? null : id));
  }, []);

  const run = useCallback((action: () => void) => {
    setOpenMenu(null);
    action();
  }, []);

  const scaleLabel = `${Math.round(uiScale * 100)}%`;

  return (
    <header className="menubar" role="banner">
      <span className="menubar__logo" aria-hidden="true">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="3" width="7" height="7" rx="1" />
          <rect x="14" y="3" width="7" height="7" rx="1" />
          <rect x="3" y="14" width="7" height="7" rx="1" />
          <rect x="14" y="14" width="7" height="7" rx="1" />
        </svg>
      </span>

      <nav className="menubar__menus" role="menubar">

        {/* ── File ── */}
        <div className="menu" role="none">
          <button
            className={`menu__trigger${openMenu === "file" ? " menu__trigger--active" : ""}`}
            role="menuitem" aria-haspopup="true" aria-expanded={openMenu === "file"}
            onClick={(e) => toggle("file", e)}
          >File</button>
          {openMenu === "file" && (
            <ul className="menu__dropdown" role="menu" onClick={(e) => e.stopPropagation()}>
              <MenuItem label="New"        kbd="Ctrl+N"         onClick={() => run(onNew)} />
              <MenuItem label="Open…"      kbd="Ctrl+O"         onClick={() => run(onOpen)} />
              <Separator />
              <MenuItem label="Save"       kbd="Ctrl+S"         onClick={() => run(onSave)} />
              <MenuItem label="Save As…"   kbd="Ctrl+Shift+S"   onClick={() => run(onSaveAs)} />
              <Separator />
              <MenuItem label="Export PNG…"                     onClick={() => run(onExportPng)} />
              <MenuItem label="Export SVG…"                     onClick={() => run(onExportSvg)} />
              <MenuItem label="Export JSON…"                    onClick={() => run(onExportJson)} />
            </ul>
          )}
        </div>

        {/* ── Edit ── */}
        <div className="menu" role="none">
          <button
            className={`menu__trigger${openMenu === "edit" ? " menu__trigger--active" : ""}`}
            role="menuitem" aria-haspopup="true" aria-expanded={openMenu === "edit"}
            onClick={(e) => toggle("edit", e)}
          >Edit</button>
          {openMenu === "edit" && (
            <ul className="menu__dropdown" role="menu" onClick={(e) => e.stopPropagation()}>
              {/* Undo/redo delegate to Excalidraw's internal history via
                  dispatched keyboard events — same path as pressing the keys */}
              <MenuItem label="Undo"       kbd="Ctrl+Z"  onClick={() => run(onUndo)} />
              <MenuItem label="Redo"       kbd="Ctrl+Y"  onClick={() => run(onRedo)} />
              <Separator />
              <MenuItem label="Select All" kbd="Ctrl+A"  onClick={() => run(onSelectAll)} />
              <Separator />
              {/* Destructive — shown last, no keyboard shortcut to avoid accidents */}
              <MenuItem label="Clear Canvas" onClick={() => {
                if (window.confirm("Clear the entire canvas? This cannot be undone.")) run(onClearCanvas);
              }} danger />
            </ul>
          )}
        </div>

        {/* ── View ── */}
        <div className="menu" role="none">
          <button
            className={`menu__trigger${openMenu === "view" ? " menu__trigger--active" : ""}`}
            role="menuitem" aria-haspopup="true" aria-expanded={openMenu === "view"}
            onClick={(e) => toggle("view", e)}
          >View</button>
          {openMenu === "view" && (
            <ul className="menu__dropdown" role="menu" onClick={(e) => e.stopPropagation()}>
              {/* UI Scale — scales the whole application shell + Excalidraw UI,
                  solving the "everything looks tiny on a large monitor" problem.
                  Uses Ctrl+Shift to avoid conflicting with Excalidraw's own
                  canvas-zoom shortcuts (Ctrl+= / Ctrl+-). */}
              <li role="none" className="menu__section-label">UI Scale</li>
              <MenuItem label="Increase UI Scale" kbd="Ctrl+Shift+=" onClick={() => run(onScaleUp)} />
              <MenuItem label="Decrease UI Scale" kbd="Ctrl+Shift+−" onClick={() => run(onScaleDown)} />
              <MenuItem label={`Reset UI Scale (${scaleLabel})`} kbd="Ctrl+Shift+0" onClick={() => run(onResetScale)} />
              <Separator />
              {/* Theme — toggles Excalidraw's dark/light mode + updates the
                  app shell. Shift+Alt+D matches Excalidraw's own shortcut. */}
              <MenuItem
                label={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
                kbd="Shift+Alt+D"
                onClick={() => run(onToggleTheme)}
              />
            </ul>
          )}
        </div>

        {/* ── Help ── */}
        <div className="menu" role="none">
          <button
            className={`menu__trigger${openMenu === "help" ? " menu__trigger--active" : ""}`}
            role="menuitem" aria-haspopup="true" aria-expanded={openMenu === "help"}
            onClick={(e) => toggle("help", e)}
          >Help</button>
          {openMenu === "help" && (
            <ul className="menu__dropdown" role="menu" onClick={(e) => e.stopPropagation()}>
              <MenuItem label="Keyboard Shortcuts…" onClick={() => run(onShowShortcuts)} />
              <Separator />
              <MenuItem label="About…" onClick={() => run(onShowAbout)} />
            </ul>
          )}
        </div>

      </nav>

      {/* Centre title — shows dirty indicator + current filename */}
      <span className="menubar__title" aria-live="polite">
        {isDirty && <span className="menubar__dirty" aria-label="Unsaved changes">●&nbsp;</span>}
        {fileName}
      </span>
    </header>
  );
}

// ── Sub-components ────────────────────────────────────────────────────────────

function MenuItem({
  label, kbd, onClick, danger,
}: {
  label: string;
  kbd?: string;
  onClick: () => void;
  danger?: boolean;
}) {
  return (
    <li role="none">
      <button
        role="menuitem"
        className={danger ? "menu__item--danger" : undefined}
        onClick={onClick}
      >
        {label}
        {kbd && <kbd>{kbd}</kbd>}
      </button>
    </li>
  );
}

function Separator() {
  return <li className="menu__separator" role="separator" />;
}
