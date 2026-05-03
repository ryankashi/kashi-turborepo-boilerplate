// AppManager.ts

// Types

// Backend Functions
import { app, ipcMain } from 'electron';

function startAppManager() {
	ipcMain.on('AppManager/quit-app', () => app.quit());
}

export { startAppManager };
