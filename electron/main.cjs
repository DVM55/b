const { app, BrowserWindow } = require("electron");
const path = require("path");
const { spawn } = require("child_process");

let mainWindow = null;
let backendProcess = null;

function startBackend() {
  let nodePath;
  let serverPath;

  if (app.isPackaged) {
    nodePath = path.join(
      process.resourcesPath,
      "runtime",
      "node.exe"
    );

    serverPath = path.join(
      process.resourcesPath,
      "server",
      "index.js"
    );
  } else {
    nodePath = process.execPath;

    serverPath = path.join(
      __dirname,
      "..",
      "server",
      "index.js"
    );
  }

  const serverDirectory = path.dirname(serverPath);

  console.log("=================================");
  console.log("Starting backend...");
  console.log("Node:", nodePath);
  console.log("Server:", serverPath);
  console.log("CWD:", serverDirectory);
  console.log("=================================");

  const spawnOptions = {
    cwd: serverDirectory,
    windowsHide: app.isPackaged,
    stdio: "pipe"
  };

  if (!app.isPackaged) {
    spawnOptions.env = {
      ...process.env,
      ELECTRON_RUN_AS_NODE: "1"
    };
  }

  backendProcess = spawn(
    nodePath,
    [serverPath],
    spawnOptions
  );

  backendProcess.stdout.on("data", (data) => {
    console.log(`[BACKEND] ${data.toString()}`);
  });

  backendProcess.stderr.on("data", (data) => {
    console.error(`[BACKEND ERROR] ${data.toString()}`);
  });

  backendProcess.on("error", (error) => {
    console.error("[BACKEND SPAWN ERROR]", error);
  });

  backendProcess.on("exit", (code, signal) => {
    console.log(
      `[BACKEND EXIT] code=${code}, signal=${signal}`
    );

    backendProcess = null;
  });
}

function stopBackend() {
  if (!backendProcess) {
    return;
  }

  console.log("Stopping backend...");

  try {
    backendProcess.kill();
  } catch (error) {
    console.error("Error stopping backend:", error);
  }

  backendProcess = null;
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
    indexPath = path.join(
      app.getAppPath(),
      "dist",
      "index.html"
    );
  } else {
    indexPath = path.join(
      __dirname,
      "..",
      "dist",
      "index.html"
    );
  }

  console.log("Frontend:", indexPath);

  mainWindow.loadFile(indexPath);

  mainWindow.webContents.openDevTools();

  mainWindow.on("closed", () => {
    mainWindow = null;
  });
}

app.whenReady().then(() => {
  startBackend();
  createWindow();
});

app.on("before-quit", () => {
  stopBackend();
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});