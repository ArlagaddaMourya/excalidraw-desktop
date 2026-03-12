// Prevents an extra console window from appearing in release builds on Windows.
// DO NOT REMOVE this line.
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

fn main() {
    excalidraw_desktop_lib::run();
}
