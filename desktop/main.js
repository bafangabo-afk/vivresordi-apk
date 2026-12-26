const { app, BrowserWindow, Menu } = require('electron');
const path = require('path');

function ouvrir() {
  Menu.setApplicationMenu(null);
  const w = new BrowserWindow({
    width: 760,
    height: 920,
    minWidth: 380,
    title: 'Vivres',
    icon: path.join(__dirname, 'app', 'icon-512.png'),
    webPreferences: { contextIsolation: true }
  });
  w.loadFile(path.join(__dirname, 'app', 'index.html'));
}

app.whenReady().then(ouvrir);
app.on('window-all-closed', () => app.quit());
