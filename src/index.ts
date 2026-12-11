import { type CommandsRegistry, registerCommand, runCommand } from "./commands/registry.js";
import { 
  handlerRegister, 
  handlerLogin, 
  handlerReset, 
  handlerUsers,
} from "./commands/users.js";
import { handlerAgg } from "./commands/aggregate.js";
import { handlerFeeds } from "./commands/feed.js";
import { handlerAddFeed } from "./commands/feed.js";
import { handlerFollow, handlerFollowing } from "./commands/follow.js";
import { middlewareLoggedIn } from "./middleware/logged-in.js";
import { handlerUnfollow } from "./commands/unfollow.js";
import { handlerBrowse } from "./commands/browse.js";

async function main() {
  const registry: CommandsRegistry = {};
  registerCommand(registry, "login", handlerLogin);
  registerCommand(registry, "register", handlerRegister);
  registerCommand(registry, "reset", handlerReset);
  registerCommand(registry, "users", handlerUsers);
  registerCommand(registry, "agg", handlerAgg);
  registerCommand(registry, "addfeed", middlewareLoggedIn(handlerAddFeed));
  registerCommand(registry, "feeds", handlerFeeds);
  registerCommand(registry, "follow", middlewareLoggedIn(handlerFollow));
  registerCommand(registry, "following", middlewareLoggedIn(handlerFollowing));
  registerCommand(registry, "unfollow", middlewareLoggedIn(handlerUnfollow));
  registerCommand(registry, "browse", middlewareLoggedIn(handlerBrowse));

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