import { db } from "../index.js";
import { feedFollows } from "../schema.js";
import { eq, and } from "drizzle-orm";


export async function deleteFeedFollow(userId: string, feedId: string) {
    const [result] = await db
        .delete(feedFollows)
        .where(and(eq(feedFollows.userId, userId), eq(feedFollows.feedId, feedId)))
        .returning();

    return result;
}