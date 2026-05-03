// TcgWebsocketServer.ts

import { DefaultEventsMap, Server, Socket } from 'socket.io';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function startTcgWebsocket(io: Server<DefaultEventsMap, DefaultEventsMap, DefaultEventsMap, any>, socket: Socket<DefaultEventsMap, DefaultEventsMap, DefaultEventsMap, any>) {
	console.log('calling startTcgWebsocket!');
	socket.on('join-room', (roomId) => {
		socket.join(roomId);
		console.log('joining room:', roomId);
		socket.join(roomId);
	});

	socket.on('leave-room', (roomId) => {
		socket.leave(roomId);
		console.log('leaving room:', roomId);
	});

	socket.on('offer', ({ offer, roomId }) => {
		console.log('got offer:', offer, roomId);
		socket.to(roomId).emit('offer', { offer, roomId });
	});

	socket.on('answer', ({ answer, roomId }) => {
		console.log('got wtbrtc answer:', answer, roomId);
		socket.to(roomId).emit('answer', { answer, roomId });
	});

	socket.on('ice-candidate', ({ candidate, roomId }) => {
		socket.to(roomId).emit('ice-candidate', { candidate });
	});

	socket.on('disconnect', () => {
		console.log('A user disconnected');
	});
}

export { startTcgWebsocket };
