import { db } from "../index.js";
import { feedFollows, feeds, posts } from "../schema.js";
import { RSSItem } from "../../rss.js";
import { eq, sql } from "drizzle-orm";

export async function createPost(post: RSSItem, feedId: string) {
    const parsedDate = post.pubDate ? new Date(post.pubDate) : null;
    const publishedAt =
        parsedDate && Number.isFinite(parsedDate.getTime()) ? parsedDate : null;
    
    const [result] = await db.insert(posts).values({
        title: post.title,
        url: post.link,
        description: post.description,
        publishedAt,
        feedId,
    }).onConflictDoNothing({ target: posts.url }).returning();
    return result;
}

export async function getPostsForUser(userId: string, limit: number = 2) {
    const userPosts = await db.select({
        id: posts.id,
        title: posts.title,
        url: posts.url,
        description: posts.description,
        publishedAt: posts.publishedAt,
    })
        .from(posts)
        .innerJoin(feedFollows, eq(feedFollows.feedId, posts.feedId))
        .where(eq(feedFollows.userId, userId))
        .orderBy(sql`${posts.publishedAt} DESC NULLS LAST`)
        .limit(limit);

    return userPosts;
}