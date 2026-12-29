import { MongoClient, type Db } from "mongodb";

// DNS Hack for local/ISP that block SRV lookups
try {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  require("node:dns/promises").setServers(["1.1.1.1", "8.8.8.8"]);
} catch {
  // Ignore in environments where it's not allowed
}

declare global {
  // เก็บ client ไว้ข้าม hot reload ตอนพัฒนา
  var _mongoClient: MongoClient | undefined;
}

function getClient(): MongoClient {
  if (!globalThis._mongoClient) {
    const uri = process.env.MONGODB_URI;
    if (!uri) throw new Error("MONGODB_URI is not configured (see .env.example)");
    globalThis._mongoClient = new MongoClient(uri, {
      family: 4, // Force IPv4 — fixes SRV lookup issues on some ISPs
      serverSelectionTimeoutMS: 45000,
      connectTimeoutMS: 45000,
      socketTimeoutMS: 45000,
      maxPoolSize: 10,
      minPoolSize: 1,
    });
  }
  return globalThis._mongoClient;
}

/** ใช้ชื่อ database จาก connection string */
export async function getDb(): Promise<Db> {
  const client = await getClient().connect();
  return client.db();
}
