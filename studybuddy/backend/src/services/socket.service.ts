import { Server, Socket } from 'socket.io';

export const setupSocketIO = (io: Server) => {
  io.on('connection', (socket: Socket) => {
    console.log(`🔌 User connected socket: ${socket.id}`);

    // Join room events
    socket.on('join-room', (roomId: string, userId: string) => {
      socket.join(roomId);
      console.log(`👤 User ${userId} joined room ${roomId}`);
      // Notify other room members
      socket.to(roomId).emit('user-connected', userId);

      socket.on('disconnect', () => {
        console.log(`👤 User ${userId} disconnected from room ${roomId}`);
        socket.to(roomId).emit('user-disconnected', userId);
      });
    });

    // Chat Message Events
    socket.on('send-message', (data: { roomId: string; senderName: string; message: string }) => {
      io.to(data.roomId).emit('new-message', {
        senderName: data.senderName,
        message: data.message,
        timestamp: new Date()
      });
    });

    // Collaborative Code Editor Sync Event
    socket.on('editor-change', (data: { roomId: string; value: string }) => {
      socket.to(data.roomId).emit('editor-update', data.value);
    });

    // Match notification triggers
    socket.on('notify-match-request', (data: { receiverId: string; requesterName: string }) => {
      socket.to(data.receiverId).emit('match-requested', {
        message: `${data.requesterName} sent you a study match request!`
      });
    });
  });
};
