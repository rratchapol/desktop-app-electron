import { contextBridge, ipcRenderer } from 'electron'

contextBridge.exposeInMainWorld('pomodoroDrak', {
  retry: () => ipcRenderer.invoke('app:retry')
})
