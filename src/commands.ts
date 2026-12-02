import { setUser } from "./config.js";

export type CommandHandler = (cmdName: string, ...args: string[]) => void;
export type CommandsRegistry = Record<string, CommandHandler>;

export function handlerLogin(cmdName: string, ...args: string[]) {
    if (args.length !== 1) {
        throw new Error(`usage: ${cmdName} <username>`);
    }
    const [userName] = args;
    setUser(userName);
    console.log(`user "${userName}" has been set`);
}

export function registerCommand(
    registry: CommandsRegistry,
    cmdName: string,
    handler: CommandHandler,
) {
    registry[cmdName] = handler;
}

export function runCommand(
    registry: CommandsRegistry,
    cmdName: string,
    ...args: string[]
) {
    if (!Object.hasOwn(registry, cmdName)) {
        throw new Error(`unknown command: ${cmdName}`);
    }
    registry[cmdName](cmdName, ...args);
}