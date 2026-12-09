import { MongoClient } from "mongodb";

const MONGO_URI = process.env.MONGO_URI as string;
if (!MONGO_URI) {
    throw new Error("MONGO_URI environment variable is undefined");
}
const DB_NAME = "photostack";

export interface Post {
    id: string;
    imageUrl: string;
    author: string;
    photoCount: number;
    createdAt: string;
}

// one client reused across requests
let client: MongoClient | null = null;

export default async function getCollection(name: string) {
    if (!client) {
        // only keep the client once it connects so a failed try can retry
        const newClient = new MongoClient(MONGO_URI);
        await newClient.connect();
        client = newClient;
    }
    return client.db(DB_NAME).collection(name);
}
