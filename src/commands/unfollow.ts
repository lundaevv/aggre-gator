import { getFeed } from "../lib/db/queries/feeds.js";
import { deleteFeedFollow } from "../lib/db/queries/unfollow.js";
import { User } from "../lib/db/schema.js";

export async function handlerUnfollow(cmdName: string, user: User, ...args: string[]) {
    if (args.length !== 1) {
        throw new Error(`usage: ${cmdName} <url>`);
    }
    const [url] = args;
    const feed = await getFeed(url)
    if (!feed) {
        throw new Error(`Feed with URL "${url}" not found.`);
    }
    const unfollow = await deleteFeedFollow(user.id, feed.id);
    if (!unfollow) {
        throw new Error(`You are not following "${feed.name}".`);
    }
    console.log(`user <${user.name}> unfollowed feed <${feed.name}>`);
}