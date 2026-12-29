import express from "express"
import { sql } from 'drizzle-orm';
import { db } from './db/db.js';
import http from "http";
import matchesRouter from "./routes/matches.route.js";
import { attachWebsocketServer } from "./ws/server.js";
import { securityMiddleware } from "./arcjet.js";

const PORT = process.env.PORT || 8000;
const HOST = process.env.HOST || '0.0.0.0'

const app = express();
const server = http.createServer(app);

app.use(express.json())

app.get('/', (req, res) => {
    res.send("Welcome to express!!!")
})

app.use(securityMiddleware()); // Apply Arcjet security middleware to all routes

app.use('/matches', matchesRouter);     

const {broadcastMatchCreated} = attachWebsocketServer(server);
app.locals.broadcastMatchCreated = broadcastMatchCreated;

server.listen(PORT, HOST, () => {
    const baseUrl = HOST === '0.0.0.0' ? `http://localhost:${PORT}` : `http://${HOST}:${PORT}`;
    console.log(`Server is running on ${baseUrl}`)
    console.log(`Websocket server is running on ${baseUrl.replace('http', 'ws')}/ws`)
})
