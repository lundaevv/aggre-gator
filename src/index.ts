import { type CommandsRegistry, registerCommand, runCommand } from "./commands.js";
import { handlerRegister, handlerLogin } from "./commands/users.js";

async function main() {
  const registry: CommandsRegistry = {};
  registerCommand(registry, "login", handlerLogin);
  registerCommand(registry, "register", handlerRegister);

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