import express from "express"
import { sql } from 'drizzle-orm';
import { db } from './db/db.js';
const PORT = 8000

const app = express();

app.use(express.json())

app.get('/', (req, res) => {
    res.send("Welcome to express!!!")
})

app.get('/db/version', async (req, res) => {
    const result = await db.execute(sql`SELECT version()`);
    res.json({ version: result.rows[0].version });
})

app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`)
})
