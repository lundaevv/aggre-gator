import { db } from "../index.js";
import { feeds } from "../schema.js";

export async function createFeed(name: string, url: string, userId: string) {
    const [result] = await db.insert(feeds).values({
        name,
        url,
        userId,
    }).returning();
    return result;
}

export async function getFeeds() {
    return await db.select().from(feeds);
}