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
    await db.delete(users);
}

export async function getUsers() {
    return await db.select().from(users);
}