const { app, BrowserWindow } = require('electron/main')
const path = require('node:path');

// Automatically reload the Electron window when HTML, CSS, or dist/bundle.js changes
require('electron-reload')(__dirname, {
  electron: path.join(__dirname, 'node_modules', '.bin', 'electron'),
  ignored: /src|node_modules|[\/\\]\./ // Ignore src/ so it waits until dist/bundle.js finishes building
});

const createWindow = () => {
  const win = new BrowserWindow({
    width: 800,
    height: 600
  })

  win.loadFile('index.html')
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