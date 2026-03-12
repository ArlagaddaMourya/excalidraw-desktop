/**
 * Single boundary layer between the React frontend and the Tauri/Rust backend.
 * All invoke() calls and dialog interactions live here.
 */

import { invoke } from "@tauri-apps/api/core";
import { getCurrentWebviewWindow } from "@tauri-apps/api/webviewWindow";
import { open, save } from "@tauri-apps/plugin-dialog";

// ---------------------------------------------------------------------------
// File I/O — backed by custom Rust commands (no fs plugin needed)
// ---------------------------------------------------------------------------

export async function readFile(path: string): Promise<string> {
  return invoke<string>("read_file", { path });
}

export async function saveFile(path: string, contents: string): Promise<void> {
  return invoke<void>("save_file", { path, contents });
}

/** PNG binary is serialised as a plain number[] (Vec<u8> on the Rust side). */
export async function saveBinaryFile(
  path: string,
  data: number[]
): Promise<void> {
  return invoke<void>("save_binary_file", { path, data });
}

// ---------------------------------------------------------------------------
// Window title
// ---------------------------------------------------------------------------

export async function setWindowTitle(title: string): Promise<void> {
  return invoke<void>("set_window_title", { title });
}

// ---------------------------------------------------------------------------
// WebView zoom — uses WebView2's native zoom (plugin:webview|set_webview_zoom)
//
// This is the ONLY correct way to scale a Tauri app UI without breaking pointer
// events.  CSS zoom / transform: scale on ancestor elements cause
// clientX/clientY vs getBoundingClientRect() mismatches that break Excalidraw's
// hit-testing.  WebView2-level zoom keeps the entire coordinate system
// consistent — viewport units, clientX/Y, getBoundingClientRect() all agree.
// ---------------------------------------------------------------------------

export async function setWebviewZoom(factor: number): Promise<void> {
  return getCurrentWebviewWindow().setZoom(factor);
}

// ---------------------------------------------------------------------------
// File dialogs — backed by tauri-plugin-dialog
// ---------------------------------------------------------------------------

/** Open a single .excalidraw / .json file. Returns null when cancelled. */
export async function showOpenDialog(): Promise<string | null> {
  const result = await open({
    multiple: false,
    filters: [
      { name: "Excalidraw", extensions: ["excalidraw", "json"] },
    ],
  });
  // open() returns string | string[] | null; multiple:false → string | null
  return typeof result === "string" ? result : null;
}

/** Save-as dialog for .excalidraw files. Returns null when cancelled. */
export async function showSaveDialog(
  defaultName = "diagram.excalidraw"
): Promise<string | null> {
  const result = await save({
    defaultPath: defaultName,
    filters: [{ name: "Excalidraw", extensions: ["excalidraw"] }],
  });
  return result ?? null;
}

/** Save-as dialog for PNG exports. */
export async function showSavePngDialog(
  defaultName = "diagram.png"
): Promise<string | null> {
  const result = await save({
    defaultPath: defaultName,
    filters: [{ name: "PNG Image", extensions: ["png"] }],
  });
  return result ?? null;
}

/** Save-as dialog for SVG exports. */
export async function showSaveSvgDialog(
  defaultName = "diagram.svg"
): Promise<string | null> {
  const result = await save({
    defaultPath: defaultName,
    filters: [{ name: "SVG Image", extensions: ["svg"] }],
  });
  return result ?? null;
}

/** Save-as dialog for JSON exports. */
export async function showSaveJsonDialog(
  defaultName = "diagram.json"
): Promise<string | null> {
  const result = await save({
    defaultPath: defaultName,
    filters: [{ name: "JSON", extensions: ["json"] }],
  });
  return result ?? null;
}
