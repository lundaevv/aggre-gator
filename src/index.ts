import { type CommandsRegistry, registerCommand, runCommand, handlerLogin } from "./commands.js";

function main() {
  const registry: CommandsRegistry = {};
  registerCommand(registry, "login", handlerLogin);

  const [cmdName, ...args] = process.argv.slice(2);
  if (!cmdName) {
    console.error("usage: gator <command> [args...]");
    process.exit(1);
  }

  try {
    runCommand(registry, cmdName, ...args);
  } catch (err) {
    console.error(err instanceof Error ? err.message : err);
    process.exit(1);
  }
}

main();