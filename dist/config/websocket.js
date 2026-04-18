"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.broadcastNewReply = exports.broadcastNewThread = exports.initWebSocket = void 0;
const ws_1 = require("ws");
let clients = [];
const initWebSocket = (server) => {
    const wss = new ws_1.WebSocketServer({ server });
    wss.on('connection', (ws, req) => {
        const userId = Number(new URL(req.url, `http://localhost`).searchParams.get('userId'));
        if (userId) {
            clients.push({ userId, ws });
            console.log(`🔌 WebSocket connected: userId ${userId}`);
        }
        ws.on('close', () => {
            clients = clients.filter(c => c.ws !== ws);
            console.log(`❌ WebSocket disconnected: userId ${userId}`);
        });
    });
    return wss;
};
exports.initWebSocket = initWebSocket;
const broadcastNewThread = (thread) => {
    const message = JSON.stringify({ type: 'NEW_THREAD', data: thread });
    clients.forEach(({ ws }) => {
        if (ws.readyState === ws_1.WebSocket.OPEN)
            ws.send(message);
    });
};
exports.broadcastNewThread = broadcastNewThread;
const broadcastNewReply = (threadId, reply) => {
    const message = JSON.stringify({ type: 'NEW_REPLY', threadId, data: reply });
    clients.forEach(({ ws }) => {
        if (ws.readyState === ws_1.WebSocket.OPEN)
            ws.send(message);
    });
};
exports.broadcastNewReply = broadcastNewReply;
//# sourceMappingURL=websocket.js.map