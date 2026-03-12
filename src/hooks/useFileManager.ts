import { useState, useCallback } from "react";
import type { ExcalidrawImperativeAPI } from "@excalidraw/excalidraw/types";
import {
  readFile,
  saveFile,
  saveBinaryFile,
  setWindowTitle,
  showOpenDialog,
  showSaveDialog,
  showSavePngDialog,
  showSaveSvgDialog,
  showSaveJsonDialog,
} from "../lib/tauriCommands";
import { exportAsPng, exportAsSvg, serializeScene } from "../lib/excalidrawExport";

const APP_NAME = "Architecture Diagram Editor";

export interface FileState {
  currentPath: string | null;
  isDirty: boolean;
}

export function useFileManager(api: ExcalidrawImperativeAPI | null) {
  const [fileState, setFileState] = useState<FileState>({
    currentPath: null,
    isDirty: false,
  });

  // Derive display name from path
  const fileName = fileState.currentPath
    ? fileState.currentPath.split(/[/\\]/).pop() ?? "Untitled"
    : "Untitled";

  // -------------------------------------------------------------------------
  // Internal helpers
  // -------------------------------------------------------------------------

  const updateTitle = useCallback(
    async (path: string | null, dirty: boolean) => {
      const name = path ? (path.split(/[/\\]/).pop() ?? "Untitled") : "Untitled";
      const dirtyMark = dirty ? "● " : "";
      await setWindowTitle(`${dirtyMark}${name} — ${APP_NAME}`).catch(console.warn);
    },
    []
  );

  const writeScene = useCallback(
    async (path: string) => {
      if (!api) return;
      const json = serializeScene(api);
      await saveFile(path, json);
      setFileState({ currentPath: path, isDirty: false });
      await updateTitle(path, false);
    },
    [api, updateTitle]
  );

  // -------------------------------------------------------------------------
  // Public file operations
  // -------------------------------------------------------------------------

  /** Clear the canvas and reset to a new untitled diagram. */
  const newFile = useCallback(() => {
    if (!api) return;
    api.resetScene();
    setFileState({ currentPath: null, isDirty: false });
    updateTitle(null, false);
  }, [api, updateTitle]);

  /** Open an existing .excalidraw or .json file via the system file picker. */
  const openFile = useCallback(async () => {
    if (!api) return;
    const path = await showOpenDialog();
    if (!path) return;

    try {
      const contents = await readFile(path);
      const data = JSON.parse(contents);

      api.updateScene({
        elements: data.elements ?? [],
        appState: {
          ...(data.appState ?? {}),
          // Tauri apps don't have a URL-based collaborator concept
          collaborators: new Map(),
        },
      });

      // Load embedded images if present
      if (data.files) {
        const fileEntries = Object.values(data.files) as Parameters<
          typeof api.addFiles
        >[0];
        api.addFiles(fileEntries);
      }

      setFileState({ currentPath: path, isDirty: false });
      await updateTitle(path, false);
    } catch (err) {
      console.error("Failed to open file:", err);
      alert(`Could not open file:\n${err}`);
    }
  }, [api, updateTitle]);

  /** Save to the current path, or fall back to Save As. */
  const saveCurrentFile = useCallback(async () => {
    if (!api) return;
    if (fileState.currentPath) {
      await writeScene(fileState.currentPath).catch((err) => {
        console.error("Save failed:", err);
        alert(`Could not save file:\n${err}`);
      });
    } else {
      await saveAs();
    }
  }, [api, fileState.currentPath, writeScene]);

  /** Always prompt for a new path. */
  const saveAs = useCallback(async () => {
    if (!api) return;
    const path = await showSaveDialog(fileName.replace(/\.excalidraw$/, "") + ".excalidraw");
    if (!path) return;
    await writeScene(path).catch((err) => {
      console.error("Save As failed:", err);
      alert(`Could not save file:\n${err}`);
    });
  }, [api, fileName, writeScene]);

  /** Export the scene as a PNG image. */
  const exportPng = useCallback(async () => {
    if (!api) return;
    const path = await showSavePngDialog(
      fileName.replace(/\.(excalidraw|json)$/, "") + ".png"
    );
    if (!path) return;
    try {
      const data = await exportAsPng(api);
      await saveBinaryFile(path, data);
    } catch (err) {
      console.error("PNG export failed:", err);
      alert(`PNG export failed:\n${err}`);
    }
  }, [api, fileName]);

  /** Export the scene as an SVG image. */
  const exportSvg = useCallback(async () => {
    if (!api) return;
    const path = await showSaveSvgDialog(
      fileName.replace(/\.(excalidraw|json)$/, "") + ".svg"
    );
    if (!path) return;
    try {
      const svgString = await exportAsSvg(api);
      await saveFile(path, svgString);
    } catch (err) {
      console.error("SVG export failed:", err);
      alert(`SVG export failed:\n${err}`);
    }
  }, [api, fileName]);

  /** Export the scene as plain JSON (same format as .excalidraw). */
  const exportJson = useCallback(async () => {
    if (!api) return;
    const path = await showSaveJsonDialog(
      fileName.replace(/\.(excalidraw|json)$/, "") + ".json"
    );
    if (!path) return;
    try {
      const json = serializeScene(api);
      await saveFile(path, json);
    } catch (err) {
      console.error("JSON export failed:", err);
      alert(`JSON export failed:\n${err}`);
    }
  }, [api, fileName]);

  /** Call this from the Excalidraw onChange callback to mark unsaved changes. */
  const markDirty = useCallback(() => {
    setFileState((prev) => {
      if (prev.isDirty) return prev; // avoid churn
      updateTitle(prev.currentPath, true);
      return { ...prev, isDirty: true };
    });
  }, [updateTitle]);

  return {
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
  };
}
