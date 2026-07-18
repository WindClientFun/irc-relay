const { WebSocketServer } = require('ws');

const PORT = process.env.PORT || 3000;

const server = new WebSocketServer({ port: PORT });

const clients = new Set();

server.on('connection', (ws) => {
    clients.add(ws);
    console.log(`[+] Client connected (${clients.size} total)`);

    ws.on('message', (data) => {
        const msg = data.toString();
        for (const client of clients) {
            if (client.readyState === 1) {
                client.send(msg);
            }
        }
    });

    ws.on('close', () => {
        clients.delete(ws);
        console.log(`[-] Client disconnected (${clients.size} total)`);
    });

    ws.on('error', () => {
        clients.delete(ws);
    });
});

server.on('listening', () => {
    console.log(`IRC Relay running on port ${PORT}`);
});
