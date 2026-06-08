import { app, BrowserWindow, Menu, shell, ipcMain, session } from 'electron'
import { autoUpdater } from 'electron-updater'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

const APP_URL = 'https://pomodoro-dragon.vercel.app'
const INTERNAL_HOSTNAME = 'pomodoro-dragon.vercel.app'
const WINDOW_SIZE = {
  width: 1200,
  height: 800
}

let mainWindow = null

function getPreloadPath() {
  return join(__dirname, '../preload/index.mjs')
}

function getIconPath() {
  return join(__dirname, '../../assets/icon.png')
}

function getErrorPageUrl() {
  const errorPage = join(__dirname, '../renderer/error.html')
  return `file://${errorPage}?message=${encodeURIComponent('ติดต่อ admin')}`
}

function isInternalUrl(targetUrl) {
  try {
    const parsedUrl = new URL(targetUrl)
    return parsedUrl.protocol === 'https:' && parsedUrl.hostname === INTERNAL_HOSTNAME
  } catch {
    return false
  }
}

function isAllowedExternalUrl(targetUrl) {
  try {
    const parsedUrl = new URL(targetUrl)
    return parsedUrl.protocol === 'https:' || parsedUrl.protocol === 'http:'
  } catch {
    return false
  }
}

function createApplicationMenu() {
  const template = [
    {
      label: 'File',
      submenu: [
        {
          label: 'Quit',
          accelerator: process.platform === 'darwin' ? 'Cmd+Q' : 'Ctrl+Q',
          click: () => app.quit()
        }
      ]
    }
  ]

  Menu.setApplicationMenu(Menu.buildFromTemplate(template))
}

function configurePermissions() {
  session.defaultSession.setPermissionRequestHandler((_webContents, permission, callback) => {
    if (permission === 'clipboard-sanitized-write') {
      callback(true)
      return
    }

    callback(false)
  })
}

function configureAutoUpdater() {
  if (!app.isPackaged) {
    return
  }

  autoUpdater.autoDownload = true
  autoUpdater.checkForUpdatesAndNotify().catch((error) => {
    console.error('Auto update check failed:', error)
  })
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: WINDOW_SIZE.width,
    height: WINDOW_SIZE.height,
    resizable: true,
    icon: getIconPath(),
    webPreferences: {
      preload: getPreloadPath(),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false,
      partition: 'persist:pomodoro-drak'
    }
  })

  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    if (isInternalUrl(url)) {
      mainWindow.loadURL(url)
      return { action: 'deny' }
    }

    if (isAllowedExternalUrl(url)) {
      shell.openExternal(url)
    }

    return { action: 'deny' }
  })

  mainWindow.webContents.on('will-navigate', (event, url) => {
    if (isInternalUrl(url)) {
      return
    }

    event.preventDefault()

    if (isAllowedExternalUrl(url)) {
      shell.openExternal(url)
    }
  })

  mainWindow.webContents.on('did-fail-load', (_event, errorCode, _errorDescription, validatedUrl, isMainFrame) => {
    if (!isMainFrame || errorCode === -3 || validatedUrl.startsWith('file://')) {
      return
    }

    mainWindow.loadURL(getErrorPageUrl())
  })

  mainWindow.loadURL(APP_URL)
}

ipcMain.handle('app:retry', () => {
  if (mainWindow && !mainWindow.isDestroyed()) {
    mainWindow.loadURL(APP_URL)
  }
})

app.whenReady().then(() => {
  configurePermissions()
  createApplicationMenu()
  createWindow()
  configureAutoUpdater()
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow()
  }
})
