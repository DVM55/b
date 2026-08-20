const { app, BrowserWindow } = require('electron');
const path = require('path');
const { spawn } = require('child_process');

let mainWindow;
let backendProcess;

function startBackend() {
  let nodePath;
  let serverPath;

  if (app.isPackaged) {
    // =========================
    // PRODUCTION
    // =========================
    nodePath = path.join(
      process.resourcesPath,
      'runtime',
      'node.exe'
    );

    serverPath = path.join(
      process.resourcesPath,
      'server',
      'index.js'
    );
  } else {
    // =========================
    // DEVELOPMENT
    // =========================
    nodePath = process.execPath;

    serverPath = path.join(
      __dirname,
      '..',
      'server',
      'index.js'
    );
  }

  console.log('Node:', nodePath);
  console.log('Server:', serverPath);

  const spawnOptions = {
    cwd: path.dirname(serverPath),
    windowsHide: app.isPackaged,
    stdio: app.isPackaged ? 'ignore' : 'inherit'
  };

  if (!app.isPackaged) {
    spawnOptions.env = {
      ...process.env,
      ELECTRON_RUN_AS_NODE: '1'
    };
  }

  backendProcess = spawn(
    nodePath,
    [serverPath],
    spawnOptions
  );

  backendProcess.on('error', (error) => {
    console.error('Backend error:', error);
  });

  backendProcess.on('exit', (code) => {
    console.log('Backend exited:', code);
  });
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1366,
    height: 768,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false
    }
  });

  let indexPath;

  if (app.isPackaged) {
    // =========================
    // FRONTEND TRONG app.asar
    // =========================
    indexPath = path.join(
      app.getAppPath(),
      'dist',
      'index.html'
    );
  } else {
    // =========================
    // DEVELOPMENT
    // =========================
    indexPath = path.join(
      __dirname,
      '..',
      'dist',
      'index.html'
    );
  }

  console.log('Frontend:', indexPath);

  mainWindow.loadFile(indexPath);

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

app.whenReady().then(() => {
  startBackend();
  createWindow();
});

app.on('before-quit', () => {
  if (backendProcess) {
    backendProcess.kill();
    backendProcess = null;
  }
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});