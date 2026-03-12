use std::fs;
use tauri::command;

/// Read a UTF-8 text file and return its contents.
/// Used for loading .excalidraw JSON scene files.
#[command]
pub async fn read_file(path: String) -> Result<String, String> {
    fs::read_to_string(&path).map_err(|e| format!("Failed to read '{}': {}", path, e))
}

/// Write a UTF-8 string to a file.
/// Used for saving .excalidraw JSON and .svg exports.
#[command]
pub async fn save_file(path: String, contents: String) -> Result<(), String> {
    fs::write(&path, contents.as_bytes())
        .map_err(|e| format!("Failed to write '{}': {}", path, e))
}

/// Write raw bytes to a file.
/// Used for saving PNG exports. The frontend converts a Blob → Uint8Array →
/// Array<number> before invoking this command. Vec<u8> handles that correctly.
#[command]
pub async fn save_binary_file(path: String, data: Vec<u8>) -> Result<(), String> {
    fs::write(&path, &data).map_err(|e| format!("Failed to write '{}': {}", path, e))
}

/// Update the title of the caller's window.
/// `window` is automatically injected by Tauri — do NOT pass it from JS.
#[command]
pub async fn set_window_title(
    window: tauri::WebviewWindow,
    title: String,
) -> Result<(), String> {
    window
        .set_title(&title)
        .map_err(|e| format!("Failed to set window title: {}", e))
}
