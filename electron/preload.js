// Empty on purpose. contextIsolation is on and nodeIntegration is off (see
// main.js), which is the secure default — the frontend talks to the
// backend over plain HTTP (as it already does), not via Electron IPC, so
// there's nothing to bridge yet.
//
// If you later want native desktop features (system tray, native file
// dialogs, auto-update, etc.), expose them here via contextBridge:
//
//   const { contextBridge, ipcRenderer } = require("electron");
//   contextBridge.exposeInMainWorld("clinicDesktop", {
//     someNativeAction: () => ipcRenderer.invoke("some-native-action"),
//   });
