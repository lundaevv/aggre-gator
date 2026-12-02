import { setUser, readConfig } from "./config.js";

function main() {
  const currentUser = "Vitali";
  setUser(currentUser);
  const configObject = readConfig();
  console.log(JSON.stringify(configObject));
}

main();