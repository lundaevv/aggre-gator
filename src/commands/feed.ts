import { readConfig } from "../config.js";
import { getUser, getUsers } from "../lib/db/queries/users.js";
import { createFeed, getFeeds } from "../lib/db/queries/feeds.js";
import { Feed, User } from "../lib/db/schema.js";
import { fetchFeed } from "../lib/rss.js";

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
    const currentUserName = readConfig().currentUserName;
    if (!currentUserName) {
        throw new Error("No current user. Run login first.");
    }
    const user = await getUser(currentUserName);
    const userId = user?.id;
    if (!userId) {
        throw new Error(`User "${currentUserName}" not found. Run login or register.`)
    }
    const feed = await createFeed(name, url, userId);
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
    console.log(feed);
    console.log(user);
}