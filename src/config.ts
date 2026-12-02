import fs from "fs";
import os from "os";
import path from "path";

const CONFIG_FILE_NAME = ".gatorconfig.json";

export type Config = {
    dbUrl: string;
    currentUserName?: string;
};

export function setUser(userName: string): void {
    const cfg = readConfig();
    cfg.currentUserName = userName;
    writeConfig(cfg);
}

export function readConfig(): Config {
    const filePath = getConfigFilePath();
    let raw: unknown;
    try {
        raw = JSON.parse(fs.readFileSync(filePath, "utf-8"));
    } catch (err) {
        throw new Error(`cannot read config at ${filePath}: ${(err as Error).message}`);
    }
    return validateConfig(raw);
}

function writeConfig(cfg: Config): void {
    const data = {
        db_url: cfg.dbUrl,
        current_user_name: cfg.currentUserName,
    };
    fs.writeFileSync(getConfigFilePath(), JSON.stringify(data, null, 2));
}

function validateConfig(raw: unknown): Config {
    if (typeof raw !== "object" || raw === null) {
        throw new Error("config must be an object");
    }
    const obj = raw as Record<string, unknown>;

    if (typeof obj.db_url !== "string") {
        throw new Error("db_url is required and must be a string");
    }
    if (obj.current_user_name !== undefined && typeof obj.current_user_name !== "string") {
        throw new Error("current_user_name must be a string");
    }
    return {
        dbUrl: obj.db_url,
        currentUserName: obj.current_user_name,
    };
}

function getConfigFilePath(): string {
    return path.join(os.homedir(), CONFIG_FILE_NAME);
}