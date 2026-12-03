import { setUser } from "../config.js";
import { createUser, deleteAllUsers, getUser, getUsers } from "../lib/db/queries/users.js";

export async function handlerLogin(cmdName: string, ...args: string[]) {
    if (args.length !== 1) {
        throw new Error(`usage: ${cmdName} <username>`);
    }
    const [userName] = args;
    const user = await getUser(userName);
    if (!user) {
        throw new Error(`username <${userName}> does not exist!`);
    }
    setUser(userName);
    console.log(`user "${userName}" has been set`);
}

export async function handlerRegister(cmdName: string, ...args: string[]) {
    if (args.length !== 1) {
        throw new Error(`usage: ${cmdName} <username>`);
    }
    const [userName] = args;
    await createUser(userName);
    setUser(userName);
    console.log(`user <${userName}> created`);
}

export async function handlerReset(cmdName: string) {
    await deleteAllUsers();
}

export async function handlerUsers(cmdName: string) {
    await getUsers();
}
