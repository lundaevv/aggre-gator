import { readConfig } from "../../../config.js";
import { db } from "../index.js";
import { users } from "../schema.js";
import { eq } from "drizzle-orm";

export async function createUser(name: string) {
    const [result] = await db.insert(users).values({ name: name }).returning();
    return result;
}

export async function getUser(name: string) {
    const [user] = await db.select().from(users).where((eq(users.name, name)));
    if (!user) {
        return undefined;
    }
    return user;
}

export async function deleteAllUsers() {
    // const rows = await db.select().from(users);
    // const isEmpty = rows.length === 0;
    // if (isEmpty) {
    //     throw new Error("users regustry is empty: nothing to reset");
    // }
    await db.delete(users);
    console.log("users registry is reset");

}

export async function getUsers() {
    const usersDb = await db.select().from(users);
    const currentUser = readConfig().currentUserName;
    for (const user of usersDb) {
        if (user.name === currentUser) {
            console.log(`* ${user.name} (current)`);
            continue;
        }
        console.log(`* ${user.name}`);
    }
}