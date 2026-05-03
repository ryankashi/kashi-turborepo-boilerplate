// server.js

import { startTcgWebsocket } from '@/TcgWebsocketServer';
import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
	cors: {
		origin: '*',
		methods: ['GET', 'POST']
	}
});

// Middleware
// app.use(express.json());
// app.use(express.static('public'));

// Socket.IO connection handling
io.on('connection', (socket) => {
	// dummy commits
	startTcgWebsocket(io, socket);
});

const PORT = process.env.PORT || 3434;

httpServer.listen(PORT, () => {
	console.log(`Server running on http://localhost:${PORT}`);
});
console.log('Test if you see this console.log statement!');

// @ts-ignore // @ts-expect-error vite related shit
// if (import.meta.env.PROD) app.listen(3435);
// app.listen(3435);

export const viteNodeApp = app;
