import { getFeed } from "../lib/db/queries/feeds.js";
import { createFeedFollow, getFeedFollowsForUser } from "../lib/db/queries/follow.js";
import { User } from "../lib/db/schema.js";


export async function handlerFollow(cmdName: string, user: User, ...args: string[]) {
    if (args.length !== 1) {
        throw new Error(`usage: ${cmdName} <url>`);
    }
    const [url] = args;
    const feed = await getFeed(url)
    if (!feed) {
        throw new Error(`Feed with URL "${url}" not found.`);
    }
    const feedFollowWithNames = await createFeedFollow(user.id, feed.id);
    console.log(`user <${(await feedFollowWithNames).userName}> now follows feed <${(await feedFollowWithNames).feedName}>`);
}

export async function handlerFollowing(cmdName: string, user: User) {
    const userFeeds = await getFeedFollowsForUser(user.id);
    console.log(`current user <${user.name}> follows:`);
    for (const feed of userFeeds) {
        console.log(` - ${feed.feedName}`);
    }
}