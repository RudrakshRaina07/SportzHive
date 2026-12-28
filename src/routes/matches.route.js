import {Router} from 'express';
import {listMatchesQuerySchema, createMatchSchema} from '../validation/matches.js';
import {db} from '../db/db.js';
import { desc } from 'drizzle-orm';
import { matches } from '../db/schema.js';
import { getMatchStatus } from '../utils/match-status.js';

const matchesRouter = Router();

const MAX_LIMIT = 100;

matchesRouter.get('/', async (req, res) => {
    const parsed = listMatchesQuerySchema.safeParse(req.query);

    if(!parsed.success) {
        return res.status(400).json({error: 'Invalid Query', details: parsed.error.message});
    }

    const limit = Math.min(parsed.data.limit ?? 50, MAX_LIMIT);

    try {
        const data = await db.select().from(matches).orderBy((desc(matches.createdAt))).limit(limit);
        res.json({data: data});

    }catch(error) {
        return res.status(500).json({error: 'Failed to list matches', details: parsed.error});
    }
});

matchesRouter.post('/', async (req, res) => {
    const parsed = createMatchSchema.safeParse(req.body);

    if(!parsed.success) {
        return res.status(400).json({error: 'Invalid Payload', details: parsed.error.message});
    }

    const {data: {startTime, endTime, homeScore, awayScore}} = parsed;

    try {
        const [event] = await db.insert(matches).values({
            ...parsed.data,
            startTime: new Date(startTime),
            endTime: new Date(endTime),
            homeScore: homeScore ?? 0,
            awayScore: awayScore ?? 0,
            status: getMatchStatus(startTime, endTime),
        }).returning();

        if(res.app.locals.broadcastMatchCreated) {
            res.app.locals.broadcastMatchCreated(event);
        }

        res.status(201).json({data: event});

    }catch (error) {
        return res.status(500).json({error: 'Failed to create a match', details: parsed.error});
    } 
});

export default matchesRouter;