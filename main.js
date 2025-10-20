const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');

const DEFAULT_WIDTH = 1280;
const DEFAULT_HEIGHT = 800;

function createWindow() {
  const win = new BrowserWindow({
    width: DEFAULT_WIDTH,
    height: DEFAULT_HEIGHT,
    minWidth: 1000,
    minHeight: 650,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'), // dito natin i-connect ang Firebase
      nodeIntegration: false,
      contextIsolation: true
    }
  });

  win.loadFile('index.html');

  // Optional: Para sa development lang
  // win.webContents.openDevTools();
}

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

// Example: IPC listener from renderer to main
// Kung kailangan mo gumawa ng Firebase request mula sa preload
ipcMain.handle('get-sample-data', async (event, args) => {
  // dito pwede mong i-handle ang Firebase call sa main process kung gusto mo
  return { message: 'Hello from main process!' };
});
