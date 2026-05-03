// global.d.ts

declare module '*.png' {
	const value: string;
	export default value;
}

declare module '*.jpg' {
	const value: string;
	export default value;
}

declare module '*.jpeg' {
	const value: string;
	export default value;
}

declare module '*.gif' {
	const value: string;
	export default value;
}

declare module '*.svg' {
	const value: string;
	export default value;
}

declare module '*.webp' {
	const value: string;
	export default value;
}

interface MediaStreamTrackProcessor {
	readonly readable: ReadableStream<VideoFrame>;
}

interface MediaStreamTrackProcessorInit {
	track: MediaStreamTrack;
	maxBufferSize?: number;
}

declare const MediaStreamTrackProcessor: {
	prototype: MediaStreamTrackProcessor;
	new (init: MediaStreamTrackProcessorInit): MediaStreamTrackProcessor;
};

interface VideoFrame {
	readonly displayWidth: number;
	readonly displayHeight: number;
	readonly timestamp: number;
	readonly duration?: number;
	close(): void;
}
