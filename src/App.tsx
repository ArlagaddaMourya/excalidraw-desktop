import { useState, useCallback, useEffect } from "react";
import type { ExcalidrawImperativeAPI } from "@excalidraw/excalidraw/types";

import MenuBar from "./components/MenuBar";
import Canvas from "./components/Canvas";
import StatusBar from "./components/StatusBar";
import ShortcutsModal from "./components/ShortcutsModal";
import AboutModal from "./components/AboutModal";
import { useFileManager } from "./hooks/useFileManager";
import { useKeyboardShortcuts } from "./hooks/useKeyboardShortcuts";
import { setWebviewZoom } from "./lib/tauriCommands";

const UI_SCALE_MIN = 0.5;
const UI_SCALE_MAX = 2.5;
const UI_SCALE_STEP = 0.1;

export type AppTheme = "light" | "dark";
export type ModalType = "shortcuts" | "about" | null;

export default function App() {
  const [excalidrawAPI, setExcalidrawAPI] =
    useState<ExcalidrawImperativeAPI | null>(null);

  // ── UI Scale ─────────────────────────────────────────────────────────────
  // Persisted in localStorage so it survives restarts.
  const [uiScale, setUiScale] = useState<number>(() => {
    return parseFloat(localStorage.getItem("ui-scale") ?? "1");
  });

  useEffect(() => {
    // Remove any CSS zoom artifacts from previous implementations.
    document.documentElement.style.removeProperty("zoom");
    localStorage.setItem("ui-scale", String(uiScale));

    // Use WebView2-level zoom (plugin:webview|set_webview_zoom).
    //
    // This is the only approach that keeps clientX/Y, getBoundingClientRect(),
    // and viewport units all in the same coordinate space, so Excalidraw's
    // pointer hit-testing stays correct at every scale level.
    setWebviewZoom(uiScale).catch(console.warn);
  }, [uiScale]);

  const scaleUp = useCallback(() => {
    setUiScale((prev) =>
      Math.min(UI_SCALE_MAX, parseFloat((prev + UI_SCALE_STEP).toFixed(2)))
    );
  }, []);

  const scaleDown = useCallback(() => {
    setUiScale((prev) =>
      Math.max(UI_SCALE_MIN, parseFloat((prev - UI_SCALE_STEP).toFixed(2)))
    );
  }, []);

  const resetScale = useCallback(() => setUiScale(1.0), []);

  // ── Theme ─────────────────────────────────────────────────────────────────
  const [theme, setTheme] = useState<AppTheme>(() => {
    return (localStorage.getItem("app-theme") as AppTheme) ?? "dark";
  });

  useEffect(() => {
    localStorage.setItem("app-theme", theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  }, []);

  // ── Modal ─────────────────────────────────────────────────────────────────
  const [modal, setModal] = useState<ModalType>(null);

  // ── File operations ───────────────────────────────────────────────────────
  const {
    fileState,
    fileName,
    newFile,
    openFile,
    saveCurrentFile,
    saveAs,
    exportPng,
    exportSvg,
    exportJson,
    markDirty,
  } = useFileManager(excalidrawAPI);

  // ── Edit operations ───────────────────────────────────────────────────────
  // Excalidraw manages its own undo/redo history internally. Dispatching
  // native keydown events to the window triggers Excalidraw's own handlers —
  // the same path as pressing the keys on the keyboard.
  const dispatchKey = useCallback(
    (key: string, ctrl = false, shift = false) => {
      window.dispatchEvent(
        new KeyboardEvent("keydown", {
          key,
          ctrlKey: ctrl,
          shiftKey: shift,
          bubbles: true,
          cancelable: true,
        })
      );
    },
    []
  );

  const onUndo = useCallback(() => dispatchKey("z", true), [dispatchKey]);
  const onRedo = useCallback(() => dispatchKey("y", true), [dispatchKey]);
  const onSelectAll = useCallback(() => dispatchKey("a", true), [dispatchKey]);
  const onClearCanvas = useCallback(() => {
    if (!excalidrawAPI) return;
    excalidrawAPI.resetScene();
  }, [excalidrawAPI]);

  // ── Keyboard shortcuts ────────────────────────────────────────────────────
  useKeyboardShortcuts({
    onNew: newFile,
    onOpen: openFile,
    onSave: saveCurrentFile,
    onSaveAs: saveAs,
    onScaleUp: scaleUp,
    onScaleDown: scaleDown,
    onResetScale: resetScale,
  });

  const handleApiReady = useCallback((api: ExcalidrawImperativeAPI) => {
    setExcalidrawAPI(api);
  }, []);

  return (
    <div className="app">
      <MenuBar
        fileName={fileName}
        isDirty={fileState.isDirty}
        uiScale={uiScale}
        theme={theme}
        // File
        onNew={newFile}
        onOpen={openFile}
        onSave={saveCurrentFile}
        onSaveAs={saveAs}
        onExportPng={exportPng}
        onExportSvg={exportSvg}
        onExportJson={exportJson}
        // Edit
        onUndo={onUndo}
        onRedo={onRedo}
        onSelectAll={onSelectAll}
        onClearCanvas={onClearCanvas}
        // View
        onScaleUp={scaleUp}
        onScaleDown={scaleDown}
        onResetScale={resetScale}
        onToggleTheme={toggleTheme}
        // Help
        onShowShortcuts={() => setModal("shortcuts")}
        onShowAbout={() => setModal("about")}
      />

      <div className="canvas-wrapper">
        <Canvas
          onApiReady={handleApiReady}
          onSceneChange={markDirty}
          theme={theme}
        />
      </div>

      <StatusBar
        currentPath={fileState.currentPath}
        isDirty={fileState.isDirty}
        uiScale={uiScale}
      />

      {modal === "shortcuts" && (
        <ShortcutsModal onClose={() => setModal(null)} />
      )}
      {modal === "about" && <AboutModal onClose={() => setModal(null)} />}
    </div>
  );
}
