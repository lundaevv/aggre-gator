import { getUsers } from "../lib/db/queries/users.js";
import { createFeed, getFeeds } from "../lib/db/queries/feeds.js";
import { Feed, User } from "../lib/db/schema.js";
import { fetchFeed } from "../lib/rss.js";
import { createFeedFollow } from "../lib/db/queries/follow.js";
import { requireCurrentUser } from "./current-user.js";

export async function handlerAgg(cmdName: string) {
    const url = "https://www.wagslane.dev/index.xml";
    const feed = await fetchFeed(url);
    console.log(JSON.stringify(feed));
}

export async function handlerAddFeed(cmdName: string, ...args: string[]) {
    if (args.length !== 2) {
        throw new Error(`usage: ${cmdName} <name> <url>`);
    }
    const [name, url] = args;
    const user = await requireCurrentUser();
    const feed = await createFeed(name, url, user.id);
    await createFeedFollow(user.id, feed.id);
    printFeed(feed, user);
}

export async function handlerFeeds(cmdName: string) {
    const feeds = await getFeeds();
    const users = await getUsers();
    for (const feed of feeds) {
        console.log(`Feed name: ${feed.name}`);
        console.log(`Feed URL: ${feed.url}`);
        for (const user of users) {
            if (user.id === feed.userId) {
                console.log(`Created by: ${user.name}`);
            }
        }
        console.log("-----------------------");
    }
}

function printFeed(feed: Feed, user: User) {
    console.log(`Added feed "${feed.name}". "${user.name}" now follows it.`);
}