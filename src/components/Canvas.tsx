import { Excalidraw } from "@excalidraw/excalidraw";
import "@excalidraw/excalidraw/index.css";
import type { ExcalidrawImperativeAPI } from "@excalidraw/excalidraw/types";
import type { AppTheme } from "../App";

interface CanvasProps {
  onApiReady: (api: ExcalidrawImperativeAPI) => void;
  onSceneChange: () => void;
  theme: AppTheme;
}

/**
 * Thin wrapper around the Excalidraw component.
 *
 * The outer div uses position:absolute/inset:0 so Excalidraw always receives
 * a concrete pixel height. A percentage-only height causes a zero-height canvas
 * with no error message — the absolute + inset pattern avoids this.
 */
export default function Canvas({ onApiReady, onSceneChange, theme }: CanvasProps) {
  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        right: 0,
        bottom: 0,
        left: 0,
      }}
    >
      <Excalidraw
        excalidrawAPI={onApiReady}
        onChange={onSceneChange}
        theme={theme}
        UIOptions={{
          canvasActions: {
            // Hide built-in export/save/load — we provide our own File menu
            export: false,
            loadScene: false,
            saveToActiveFile: false,
            saveAsImage: false,
            // Keep Excalidraw's built-in theme toggle hidden — View menu owns it
            toggleTheme: false,
          },
        }}
      />
    </div>
  );
}
