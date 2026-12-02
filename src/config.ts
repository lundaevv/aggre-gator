import fs from "fs";
import os from "os";
import path from "path";

const CONFIG_FILE_NAME = ".gatorconfig.json";

export type Config = {
    dbUrl: string,
    currentUserName?: string,
};

export function setUser(currentUserName: string): void {
    const currentConfig: Config = readConfig();
    currentConfig.currentUserName = currentUserName;
    writeConfig(currentConfig);
}

export function readConfig(): Config {
    const configFilePath = getConfigFilePath();
    const rawConfigData = JSON.parse(fs.readFileSync(configFilePath, { encoding: 'utf-8' }));
    const configData: Config = validateConfig(rawConfigData);
    return configData;
}

function writeConfig(cfg: Config): void {
    const configFilePath = getConfigFilePath();
    const configString = JSON.stringify({
        db_url: cfg.dbUrl,
        current_user_name: cfg.currentUserName
    });
    fs.writeFileSync(configFilePath, configString);
}

function validateConfig(rawConfig: any): Config {
    if (!(rawConfig !== null && typeof rawConfig === "object")) {
        throw new Error("config must be an object");
    }
    if (typeof rawConfig.db_url !== "string") {
        throw new Error("db_url is required and must be a string");
    }
    if (typeof rawConfig.current_user_name !== "undefined" 
        && typeof rawConfig.current_user_name !== "string") {
        throw new Error("current_user_name must be a string");
    }
    return {
        dbUrl: rawConfig.db_url,
        currentUserName: rawConfig.current_user_name,
    }
}

function getConfigFilePath(): string {
    return path.join(os.homedir(), CONFIG_FILE_NAME);
}