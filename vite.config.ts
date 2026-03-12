import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],

  // Tauri dev server must bind to localhost on a fixed port
  server: {
    port: 1420,
    strictPort: true,
    host: "localhost",
    watch: {
      // Don't watch src-tauri — cargo handles that
      ignored: ["**/src-tauri/**"],
    },
  },

  // Excalidraw 0.18+ requires es2022 target (arbitrary module namespace identifiers)
  optimizeDeps: {
    esbuildOptions: {
      target: "es2022",
    },
  },

  build: {
    target: "es2022",
    // Warn on chunks over 2MB (Excalidraw is large)
    chunkSizeWarningLimit: 2048,
  },

  // Excalidraw reads this to choose Preact vs React renderer
  define: {
    "process.env.IS_PREACT": JSON.stringify("false"),
  },

  // Keep Rust errors visible in the terminal
  clearScreen: false,
});
