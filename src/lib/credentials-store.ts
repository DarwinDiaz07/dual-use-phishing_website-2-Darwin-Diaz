import { readFileSync, writeFileSync, existsSync, mkdirSync } from "fs";
import { join } from "path";

const DATA_DIR = join(process.cwd(), "data");
const CREDENTIALS_FILE = join(DATA_DIR, "credentials.json");

interface CredentialEntry {
  email: string;
  password: string;
  timestamp: string;
}

interface CredentialsData {
  credentials: CredentialEntry[];
}

function ensureDataDir(): void {
  if (!existsSync(DATA_DIR)) {
    mkdirSync(DATA_DIR, { recursive: true });
  }
}

function readCredentials(): CredentialsData {
  ensureDataDir();

  if (!existsSync(CREDENTIALS_FILE)) {
    return { credentials: [] };
  }

  try {
    const content = readFileSync(CREDENTIALS_FILE, "utf-8");
    return JSON.parse(content) as CredentialsData;
  } catch {
    return { credentials: [] };
  }
}

function writeCredentials(data: CredentialsData): void {
  ensureDataDir();
  writeFileSync(CREDENTIALS_FILE, JSON.stringify(data, null, 2), "utf-8");
}

export function addCredential(email: string, password: string): CredentialEntry {
  const data = readCredentials();

  const entry: CredentialEntry = {
    email,
    password,
    timestamp: new Date().toISOString(),
  };

  data.credentials.push(entry);
  writeCredentials(data);

  return entry;
}

export function getAllCredentials(): CredentialEntry[] {
  return readCredentials().credentials;
}
