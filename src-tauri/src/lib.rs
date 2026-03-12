mod commands;

use commands::{read_file, save_file, save_binary_file, set_window_title};

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_dialog::init())
        // All custom commands must be in a single generate_handler! call.
        // Calling invoke_handler multiple times silently drops earlier registrations.
        .invoke_handler(tauri::generate_handler![
            read_file,
            save_file,
            save_binary_file,
            set_window_title,
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
