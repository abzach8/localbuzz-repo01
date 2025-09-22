"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.socketHandler = void 0;
const socketHandler = (io) => {
    io.on('connection', (socket) => {
        console.log('Client connected:', socket.id);
        // Join user to their personal room
        socket.on('join-user-room', (userId) => {
            socket.join(`user-${userId}`);
            console.log(`User ${userId} joined their room`);
        });
        // Join merchant to bidding room
        socket.on('join-bidding-room', (requestId) => {
            socket.join(`bidding-${requestId}`);
            console.log(`Client joined bidding room: ${requestId}`);
        });
        // Join courier to delivery room
        socket.on('join-delivery-room', (orderId) => {
            socket.join(`delivery-${orderId}`);
            console.log(`Client joined delivery room: ${orderId}`);
        });
        // Handle new bid notification
        socket.on('new-bid', (data) => {
            socket.to(`bidding-${data.requestId}`).emit('bid-update', data);
            socket.to(`user-${data.shopperId}`).emit('new-bid-notification', data);
        });
        // Handle order status updates
        socket.on('order-status-update', (data) => {
            socket.to(`delivery-${data.orderId}`).emit('status-update', data);
            socket.to(`user-${data.shopperId}`).emit('order-notification', data);
            if (data.courierId) {
                socket.to(`user-${data.courierId}`).emit('delivery-notification', data);
            }
        });
        // Handle location updates from courier
        socket.on('location-update', (data) => {
            socket.to(`delivery-${data.orderId}`).emit('courier-location', data);
        });
        socket.on('disconnect', () => {
            console.log('Client disconnected:', socket.id);
        });
    });
};
exports.socketHandler = socketHandler;
