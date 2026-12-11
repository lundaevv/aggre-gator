import { User } from "../lib/db/schema.js";
import { getPostsForUser } from "../lib/db/queries/post.js";


export async function handlerBrowse(cmdName: string, user: User, ...args: string[]) {
    const [rawLimit = "2"] = args;
    const limit = Number(rawLimit);

    if (
        args.length > 1 ||
        !/^\d+$/.test(rawLimit) ||
        !Number.isSafeInteger(limit) ||
        limit < 1
    ) {
        throw new Error(`usage: ${cmdName} [limit]`);
    }

    const posts = await getPostsForUser(user.id, limit);

    console.log(`Found ${posts.length} posts for user ${user.name}`);
    for (const post of posts) {
        console.log(`--- ${post.title} ---`);
        console.log(`Published: ${post.publishedAt}`);
        console.log(`Link: ${post.url}`);
        console.log(`Description: ${post.description}`);
        console.log(`=====================================`);
    }
}