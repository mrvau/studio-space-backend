import { Db, MongoClient } from "mongodb";

let db: Db | null = null;
let connectionPromise: Promise<Db> | null = null;

export const connectDB = async () => {
	if (db) return db;

	if (!connectionPromise) {
		const client = new MongoClient(process.env.MONGODB_URI as string);
		connectionPromise = client
			.connect()
			.then((connectedClient) => {
				db = connectedClient.db("studio-space-db");
				console.log("Successfully connected to MongoDB.");

				return db;
			})
			.catch(async (error: unknown) => {
				connectionPromise = null;
				await client.close().catch(() => undefined);
				throw error;
			});
	}

	return connectionPromise;
};

export const getCollection = async (name: string) => (await connectDB()).collection(name);
