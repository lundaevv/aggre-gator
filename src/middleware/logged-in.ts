import { User } from "../lib/db/schema.js";
import { CommandHandler } from "../commands/registry.js";
import { requireCurrentUser } from "../commands/current-user.js";

type UserCommandHandler = (
    cmdName: string,
    user: User,
    ...args: string[]
) => Promise<void>;

type middlewareLoggedIn = (handler: UserCommandHandler) => CommandHandler;

export function middlewareLoggedIn(handler: UserCommandHandler): CommandHandler {
    return async (cmdName: string, ...args: string[]) => {
        const user = await requireCurrentUser();
        await handler(cmdName, user, ...args);
    };
}