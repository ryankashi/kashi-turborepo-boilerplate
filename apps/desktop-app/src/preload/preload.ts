// See the Electron documentation for details on how to use preload scripts:
// https://www.electronjs.org/docs/latest/tutorial/process-model#preload-scripts

// apps/electron-app/src/preload.ts
import { contextBridge, ipcRenderer } from 'electron';

console.log('✅ Preload script loaded');

contextBridge.exposeInMainWorld('electronAPI', {
	ping: () => {
		console.log('📡 Renderer called ping()');
		return 'pong';
	},
	quitApp: () => ipcRenderer.send('AppManager/quit-app')
});
