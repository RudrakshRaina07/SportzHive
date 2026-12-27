import express from "express"
import { sql } from 'drizzle-orm';
import { db } from './db/db.js';
import matchesRouter from "./routes/matches.route.js";
const PORT = 8000

const app = express();

app.use(express.json())

app.get('/', (req, res) => {
    res.send("Welcome to express!!!")
})

app.use('/matches', matchesRouter);     

app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`)
})
