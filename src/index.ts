import { type CommandsRegistry, registerCommand, runCommand } from "./commands/registry.js";
import { 
  handlerRegister, 
  handlerLogin, 
  handlerReset, 
  handlerUsers,
} from "./commands/users.js";
import { handlerAgg, handlerFeeds } from "./commands/feed.js";
import { handlerAddFeed } from "./commands/feed.js";
import { handlerFollow, handlerFollowing } from "./commands/follow.js";

async function main() {
  const registry: CommandsRegistry = {};
  registerCommand(registry, "login", handlerLogin);
  registerCommand(registry, "register", handlerRegister);
  registerCommand(registry, "reset", handlerReset);
  registerCommand(registry, "users", handlerUsers);
  registerCommand(registry, "agg", handlerAgg);
  registerCommand(registry, "addfeed", handlerAddFeed);
  registerCommand(registry, "feeds", handlerFeeds);
  registerCommand(registry, "follow", handlerFollow);
  registerCommand(registry, "following", handlerFollowing);

  const [cmdName, ...args] = process.argv.slice(2);
  if (!cmdName) {
    console.error("usage: gator <command> [args...]");
    process.exit(1);
  }

  try {
    await runCommand(registry, cmdName, ...args);
    process.exit(0);
  } catch (err) {
    console.error(err instanceof Error ? err.message : err);
    process.exit(1);
  }
}

main();