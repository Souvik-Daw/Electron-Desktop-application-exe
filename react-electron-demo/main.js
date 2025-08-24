// main.js
const { app, BrowserWindow } = require('electron');
const path = require('path');

function createWindow() {
  const win = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
    },
  });

  const startUrl = process.env.ELECTRON_START_URL || 
                   `file://${path.resolve(__dirname, 'build', 'index.html')}`;

  win.loadURL(startUrl);
}

app.whenReady().then(createWindow);
