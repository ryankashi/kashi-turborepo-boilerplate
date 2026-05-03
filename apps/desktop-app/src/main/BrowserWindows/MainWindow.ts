// TCGMastersWindow.ts

import { app, session, desktopCapturer, BrowserWindow, shell } from 'electron';
import path from 'node:path';
import started from 'electron-squirrel-startup';

function createMainWindow() {
	// Create the browser window.
	// console.log('GOT DIRNAME:', __dirname);
	// console.log('MAIN_WINDOW_VITE_DEV_SERVER_URL:', MAIN_WINDOW_VITE_DEV_SERVER_URL);
	// console.log('MOBILE_WINDOW_VITE_DEV_SERVER_URL',MOBILE_WINDOW_VITE_DEV_SERVER_URL);
	// startMastersServer();
	const TCGMastersWindow = new BrowserWindow({
		width: 1024,
		height: 768,
		webPreferences: {
			preload: path.join(__dirname, 'preload.js')
		}
	});

	TCGMastersWindow.webContents.setWindowOpenHandler((details) => {
		shell.openExternal(details.url);
		return { action: 'deny' };
	});

	// and load the index.html of the app.
	if (MAIN_WINDOW_VITE_DEV_SERVER_URL) {
		TCGMastersWindow.loadURL(MAIN_WINDOW_VITE_DEV_SERVER_URL);
	} else {
		TCGMastersWindow.loadFile(path.join(__dirname, `../renderer/${MAIN_WINDOW_VITE_NAME}/index.html`));
	}

	// Open the DevTools.
	TCGMastersWindow.webContents.openDevTools();

	session.defaultSession.setDisplayMediaRequestHandler(
		(request, callback) => {
			desktopCapturer.getSources({ types: ['screen'] }).then((sources) => {
				// Grant access to the first screen found.
				console.log('got sources:', sources);
				callback({ video: sources[0], audio: 'loopback' });
			});
			// If true, use the system picker if available.
			// Note: this is currently experimental. If the system picker
			// is available, it will be used and the media request handler
			// will not be invoked.
		},
		{ useSystemPicker: true }
	);

	return TCGMastersWindow;
}

export { createMainWindow };
