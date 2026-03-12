/**
 * Pure utilities that wrap the Excalidraw export API.
 * These functions accept the imperative API ref and produce serialisable data.
 */

import {
  exportToBlob,
  exportToSvg,
  serializeAsJSON,
} from "@excalidraw/excalidraw";
import type { ExcalidrawImperativeAPI } from "@excalidraw/excalidraw/types";

/**
 * Export the current scene as a PNG and return it as a plain number[] so it
 * can be sent over invoke() to the Rust save_binary_file command (Vec<u8>).
 */
export async function exportAsPng(
  api: ExcalidrawImperativeAPI
): Promise<number[]> {
  const blob = await exportToBlob({
    elements: api.getSceneElements(),
    appState: {
      ...api.getAppState(),
      exportWithDarkMode: false,
    },
    files: api.getFiles(),
    mimeType: "image/png",
  });
  const buffer = await blob.arrayBuffer();
  return Array.from(new Uint8Array(buffer));
}

/**
 * Export the current scene as an SVG string.
 */
export async function exportAsSvg(
  api: ExcalidrawImperativeAPI
): Promise<string> {
  const svg = await exportToSvg({
    elements: api.getSceneElements(),
    appState: api.getAppState(),
    files: api.getFiles(),
  });
  return new XMLSerializer().serializeToString(svg);
}

/**
 * Serialise the current scene to the canonical Excalidraw JSON format.
 * The 4th argument "local" is required in Excalidraw 0.17+.
 */
export function serializeScene(api: ExcalidrawImperativeAPI): string {
  return serializeAsJSON(
    api.getSceneElements(),
    api.getAppState(),
    api.getFiles(),
    "local"
  );
}
