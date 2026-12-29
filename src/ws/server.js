import { WebSocket, WebSocketServer } from 'ws';
import { wsArcjet } from '../arcjet.js';

function sendJson(socket, payload) {
    if (socket.readyState !== WebSocket.OPEN) {
        return;
    }

    socket.send(JSON.stringify(payload));
}

function broadcast(wss, payload) {
    const message = JSON.stringify(payload);

    wss.clients.forEach((client) => {
        if (client.readyState === WebSocket.OPEN) {
            client.send(message);
        }
    });
}

export function attachWebsocketServer(server) {

    const wss = new WebSocketServer({
        noServer: true,
        maxPayload: 1024 * 1024
    });

    // Handle incoming WebSocket upgrade requests
    server.on('upgrade', async (req, socket, head) => {

        socket.on('error', console.error);

        const pathname = req.url.split('?')[0];

        if (pathname !== '/ws') {
            socket.end('HTTP/1.1 404 Not Found\r\nConnection: close\r\n\r\n');
            return;
        }

        // Arcjet protection
        if (wsArcjet) {
            try {
                const decision = await wsArcjet.protect(req);

                if (decision.isDenied()) {

                    if (decision.reason.isRateLimit()) {
                        socket.end(
                            'HTTP/1.1 429 Too Many Requests\r\nConnection: close\r\n\r\n'
                        );
                    } else {
                        socket.end(
                            'HTTP/1.1 403 Forbidden\r\nConnection: close\r\n\r\n'
                        );
                    }

                    return;
                }

                if (decision.isErrored()) {
                    console.error('Arcjet error:', decision.reason);

                    socket.end(
                        'HTTP/1.1 500 Internal Server Error\r\nConnection: close\r\n\r\n'
                    );
                    return;
                }

            } catch (err) {
                console.error('WS upgrade protection error:', err);

                socket.end(
                    'HTTP/1.1 500 Internal Server Error\r\nConnection: close\r\n\r\n'
                );
                return;
            }
        }

        if (socket.destroyed) {
            return;
        }

        socket.removeListener('error', console.error);

        // Upgrade HTTP connection to WebSocket
        wss.handleUpgrade(req, socket, head, (ws) => {
            wss.emit('connection', ws, req);
        });
    });

    // Handle successfully established connections
    wss.on('connection', (socket) => {

        socket.on('error', console.error);

        socket.isAlive = true;

        socket.on('pong', () => {
            socket.isAlive = true;
        });

        sendJson(socket, { type: 'welcome' });
    });

    // Heartbeat mechanism
    const interval = setInterval(() => {

        wss.clients.forEach((ws) => {

            if (ws.isAlive === false) {
                return ws.terminate();
            }

            ws.isAlive = false;
            ws.ping();
        });

    }, 30000);

    // Cleanup
    wss.on('close', () => {
        clearInterval(interval);
    });

    server.once('close', () => {
        wss.close();
    });

    // Broadcast newly created matches
    function broadcastMatchCreated(match) {
        broadcast(wss, {
            type: 'match_created',
            data: match
        });
    }

    return { broadcastMatchCreated };
}