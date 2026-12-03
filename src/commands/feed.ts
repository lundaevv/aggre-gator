import { XMLParser } from "fast-xml-parser";

type RSSFeed = {
    channel: {
        title: string;
        link: string;
        description: string;
        item: RSSItem[];
    };
};

type RSSItem = {
    title: string;
    link: string;
    description: string;
    pubDate: string;
};

export async function handlerAgg(cmdName: string) {
    const url = "https://www.wagslane.dev/index.xml";
    const feed = await fetchFeed(url);
    console.log(JSON.stringify(feed));
}


export async function fetchFeed(feedURL: string): Promise<RSSFeed> {
    const response = await fetch(feedURL, {
        headers: {
            "User-Agent": "gator",
        },
    });
    const body = await response.text();
    const parser = new XMLParser({
        processEntities: false,
    });
    const parsed = parser.parse(body);

    if (!parsed.rss?.channel) {
        throw new Error("failed to parse RSSFeed: missing channel element");
    }
    const channel = parsed.rss.channel;
    if (
        typeof channel.title !== "string" ||
        typeof channel.link !== "string" ||
        typeof channel.description !== "string"
    ) {
        throw new Error("failed to parse RSSFeed: missing or wrong metadata in channel");
    }

    const title = channel.title;
    const link = channel.link;
    const description = channel.description;

    let items: any[];

    if (channel.item) {
        items = Array.isArray(channel.item) ? channel.item : [channel.item];
    } else {
        items = [];
    }

    const validated: RSSItem[] = [];
    for (const item of items) {
        if (
            !item ||
            typeof item.title !== "string" ||
            typeof item.link !== "string" ||
            typeof item.description !== "string" ||
            typeof item.pubDate !== "string"
        ) {
            continue;
        }
        validated.push({
            title: item.title,
            link: item.link,
            description: item.description,
            pubDate: item.pubDate
        });
    }

    const finalObj: RSSFeed = {
        channel: {
            title,
            link,
            description,
            item: validated,
        },
    };

    return finalObj;    
}