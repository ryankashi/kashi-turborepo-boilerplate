// electron.d.ts

declare global {
	interface Window {
		electronAPI: {
			downloadImages: (urls: string[], cardNames: string[]) => Promise<string>;
			uploadChunk: (data: unknown) => Promise<void>;
			quitApp: () => void;
		};
	}
}

export {};
