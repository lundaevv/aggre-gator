import { readConfig } from "../config.js";
import { getUser } from "../lib/db/queries/users.js";

export async function requireCurrentUser() {
    const currentUserName = readConfig().currentUserName;
    if (!currentUserName) {
        throw new Error("No current user. Run login first.");
    }
    const user = await getUser(currentUserName);
    if (!user) {
        throw new Error(`User "${currentUserName}" not found. Run login or register.`);
    }
    return user;
}