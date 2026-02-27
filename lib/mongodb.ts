import { MongoClient, Db } from "mongodb";

const MONGODB_URI = process.env.MONGODB_URI!;

// DNS Hack for local/ISP that block SRV lookups
try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    require("node:dns/promises").setServers(["1.1.1.1", "8.8.8.8"]);
} catch {
    // Ignore in environments where it's not allowed
}

if (!MONGODB_URI) {
    throw new Error("❌ MONGODB_URI is not configured in .env.local");
}

let client: MongoClient;
let dbInstance: Db;

declare global {
    // eslint-disable-next-line no-var
    var _mongoClient: MongoClient | undefined;
}

const clientOptions = {
    family: 4, // Force IPv4 — fixes SRV lookup issues on some ISPs
    serverSelectionTimeoutMS: 45000,
    connectTimeoutMS: 45000,
    socketTimeoutMS: 45000,
    maxPoolSize: 10,
    minPoolSize: 1,
};

if (process.env.NODE_ENV === "development") {
    if (!global._mongoClient) {
        global._mongoClient = new MongoClient(MONGODB_URI, clientOptions);
    }
    client = global._mongoClient;
} else {
    client = new MongoClient(MONGODB_URI, clientOptions);
}

export async function getDb(): Promise<Db> {
    if (dbInstance) return dbInstance;
    try {
        console.log("📡 [DB] กำลังเชื่อมต่อ MongoDB...");
        await client.connect();
        dbInstance = client.db(); // ใช้ db จาก connection string (/resume)
        console.log("✅ [DB] MongoDB Connected!");
    } catch (error) {
        console.error("❌ [DB] Connection Error:", error);
        throw error;
    }
    return dbInstance;
}

export async function getProjectsCollection() {
    const db = await getDb();
    return db.collection("project");
}
