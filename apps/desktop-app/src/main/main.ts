// main-new.ts

import { app, BrowserWindow } from 'electron';
import { createMainWindow } from '@/BrowserWindows/MainWindow';

async function main() {
	const singleInstanceLock = app.requestSingleInstanceLock();
	if (!singleInstanceLock) return app.quit();

	app.on('ready', async () => {
		const mainWindow = createMainWindow();
		mainWindow.show();
	});

	// Quit when all windows are closed, except on macOS. There, it's common
	// for applications and their menu bar to stay active until the user quits
	// explicitly with Cmd + Q.

	app.on('window-all-closed', () => {
		app.quit();
	});
	// app.on('before-quit',()=>{console.log('got before-quit')});
	// app.on('will-quit',()=>{console.log('got will-quit')});
	// app.on('quit',()=>{console.log('got quit')});

	app.on('activate', () => {
		// On OS X it's common to re-create a window in the app when the
		// dock icon is clicked and there are no other windows open.
		if (BrowserWindow.getAllWindows().length === 0) {
			return;
			// createMainWindow();
		}
	});
}

main();

// In this file you can include the rest of your app's specific main process
// code. You can also put them in separate files and import them here.
