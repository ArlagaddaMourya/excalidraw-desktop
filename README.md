# Excalidraw Desktop

A lightweight, offline-first desktop diagramming app built on top of [Excalidraw](https://excalidraw.com/), packaged as a native Windows application using [Tauri](https://tauri.app/).

## Features

- Full Excalidraw canvas — freehand drawing, shapes, text, arrows
- Works 100% offline — no internet required
- File menu: New / Open / Save / Save As
- Export to PNG, SVG, or JSON
- Dark / Light theme toggle
- UI scale control (Ctrl+Shift+= / Ctrl+Shift+−)
- Native window title reflects open file name

## Download

Go to the [**Releases**](https://github.com/ArlagaddaMourya/excalidraw-desktop/releases) page and download the latest installer for Windows.

| File | Description |
|------|-------------|
| `excalidraw-desktop_x.x.x_x64-setup.exe` | NSIS installer (recommended) |
| `excalidraw-desktop_x.x.x_x64.msi` | MSI installer |

## Tech Stack

| Layer | Technology |
|-------|-----------|
| UI / Canvas | [Excalidraw](https://github.com/excalidraw/excalidraw) + React + TypeScript |
| Desktop shell | [Tauri v2](https://tauri.app/) (Rust + WebView2) |
| Bundler | Vite |

## Building from Source

Requirements: [Node.js 18+](https://nodejs.org/), [Rust](https://rustup.rs/), [Tauri CLI v2](https://tauri.app/start/prerequisites/)

```bash
git clone https://github.com/ArlagaddaMourya/excalidraw-desktop.git
cd excalidraw-desktop
npm install
cargo tauri dev       # development (hot-reload)
cargo tauri build     # production installer
```

The installer is written to `src-tauri/target/release/bundle/`.

## Credits

This project wraps the open-source [Excalidraw](https://github.com/excalidraw/excalidraw) library.
All credit for the drawing engine goes to the Excalidraw contributors.
See [NOTICE](./NOTICE) for full third-party license acknowledgements.

## License

[MIT](./LICENSE) © 2026 Mourya Arlagadda
