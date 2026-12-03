import { setUser, readConfig } from "../config.js";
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
    console.log("users registry is reset");
}

export async function handlerUsers(cmdName: string) {
    const usersDb = await getUsers();
    const currentUser = readConfig().currentUserName;
    for (const user of usersDb) {
        if (user.name === currentUser) {
            console.log(`* ${user.name} (current)`);
            continue;
        }
        console.log(`* ${user.name}`);
    }
}
