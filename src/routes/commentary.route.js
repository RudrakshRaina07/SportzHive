import { Router } from 'express';
import { desc, eq } from 'drizzle-orm';
import { db } from '../db/db.js';
import { commentary } from '../db/schema.js';
import {
    createCommentarySchema,
    listCommentaryQuerySchema,
} from '../validation/commentary.js';
import { matchIdParamSchema, matchIdParamsSchema } from '../validation/matches.js';

export const commentaryRouter = Router({ mergeParams: true });

const MAX_LIMIT = 100;

commentaryRouter.get('/', async (req, res) => {
    const paramsResult = matchIdParamSchema.safeParse(req.params);

    if (!paramsResult.success) {
        return res.status(400).json({
            error: 'Invalid Match ID',
            details: paramsResult.error.message,
        });
    }

    const queryResult = listCommentaryQuerySchema.safeParse(req.query);

    if (!queryResult.success) {
        return res.status(400).json({
            error: 'Invalid Query',
            details: queryResult.error.message,
        });
    }

    const limit = Math.min(queryResult.data.limit ?? MAX_LIMIT, MAX_LIMIT);

    try {
        const data = await db
            .select()
            .from(commentary)
            .where(eq(commentary.matchId, paramsResult.data.id))
            .orderBy(desc(commentary.createdAt))
            .limit(limit);

        return res.json({ data });
    } catch (error) {
        return res.status(500).json({
            error: 'Failed to list commentary',
            details: error instanceof Error ? error.message : 'Unknown error',
        });
    }
});

commentaryRouter.post('/', async (req, res) => {
    const paramsResult = matchIdParamsSchema.safeParse(req.params);

    if (!paramsResult.success) {
        return res.status(400).json({
            error: 'Invalid Match ID',
            details: paramsResult.error.message,
        });
    }

    const bodyResult = createCommentarySchema.safeParse(req.body);

    if (!bodyResult.success) {
        return res.status(400).json({
            error: 'Invalid Payload',
            details: bodyResult.error.message,
        });
    }

    const { minutes, ...commentaryData } = bodyResult.data;

    try {
        const [createdCommentary] = await db
            .insert(commentary)
            .values({
                ...commentaryData,
                matchId: paramsResult.data.id,
                minute: minutes,
            })
            .returning();

        if(res.app.locals.broadcastCommentary){
            res.app.locals.broadcastCommentary(createdCommentary.matchId,createdCommentary)
        }

        return res.status(201).json({ data: createdCommentary });
    } catch (error) {
        return res.status(500).json({
            error: 'Failed to create commentary',
            details: error instanceof Error ? error.message : 'Unknown error',
        });
    }
});

export default commentaryRouter;
