let io;

const init = (socketIoInstance) => {
    io = socketIoInstance;

    io.on('connection', (socket) => {
        console.log('New client connected', socket.id);

        socket.on('join_room', (room) => {
            socket.join(room);
            console.log(`User joined room: ${room}`);
        });

        socket.on('agent_status_update', (data) => {
            // Broadcast to supervisors
            io.to('supervisors').emit('agent_status_change', data);
        });

        socket.on('disconnect', () => {
            console.log('Client disconnected');
        });
    });
};

const emit = (event, data) => {
    if (io) {
        io.emit(event, data);
    }
};

const emitTo = (room, event, data) => {
    if (io) {
        io.to(room).emit(event, data);
    }
};

module.exports = {
    init,
    emit,
    emitTo
};
