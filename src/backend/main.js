const { app, BrowserWindow } = require('electron/main')
const path = require('path');
const rootDir = path.join(__dirname, '..', '..');

// Automatically reload the Electron window when HTML, CSS, or dist/bundle.js changes
require('electron-reload')(rootDir, {
  electron: path.join(rootDir, 'node_modules', '.bin', 'electron'),
  ignored: /src|node_modules|[\/\\]\./ // Ignores src/ so it waits until dist/ finishes building
});
const createWindow = () => {
  const win = new BrowserWindow({
    width: 800,
    height: 600
  })

  win.loadFile(path.join(__dirname, '..', 'renderer', 'index.html'))
  win.setMenuBarVisibility(false)
  win.webContents.openDevTools();
}

app.whenReady().then(() => {
  createWindow()

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow()
    }
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})