import { getNextFeedToFetch, markFeedFetched } from "../lib/db/queries/feeds.js";
import { createPost } from "../lib/db/queries/post.js";
import { fetchFeed } from "../lib/rss.js";


export async function handlerAgg(cmdName: string, ...args: string[]) {
    if (args.length !== 1) {
        throw new Error(`usage: ${cmdName} <time_between_reqs>`);
    }
    const [timeBetweenReqs] = args;
    const timeBetweenRequests = parseDuration(timeBetweenReqs);
    console.log(`Collecting feeds every ${timeBetweenReqs}`);
    scrapeFeeds().catch(handleError);
    
    const interval = setInterval(() => {
        scrapeFeeds().catch(handleError);
    }, timeBetweenRequests);

    await new Promise<void>((resolve) => {
        process.on("SIGINT", () => {
            console.log("Shutting down feed aggregator...");
            clearInterval(interval);
            resolve();
        });
    });
}

export async function scrapeFeeds() {
    const nextFeedToFetch = await getNextFeedToFetch();
    if (!nextFeedToFetch) {
        throw new Error("no feed to fetch");
    }
    const fetchedFeed = await fetchFeed(nextFeedToFetch.url);
    await markFeedFetched(nextFeedToFetch.id);
    for (const item of fetchedFeed.channel.item) {
        await createPost(item, nextFeedToFetch.id);
    }
}

function parseDuration(durationStr: string): number {
    const regex = /^(\d+)(ms|s|m|h)$/;
    const match = durationStr.match(regex);
    if (!match) {
        throw new Error(`Invalid duration: ${durationStr}`);
    }
    switch (match[2]) {
        case "ms":
            return Number(match[1]);
        case "s":
            return Number(match[1]) * 1000;
        case "m":
            return Number(match[1]) * 60 * 1000;
        case "h":
            return Number(match[1]) * 60 * 60 * 1000;
        default:
            throw new Error(`Invalid duration unit: ${match[2]}`);
    }
}

function handleError(err: unknown) {
    console.error("Error scraping feeds:", err);
}