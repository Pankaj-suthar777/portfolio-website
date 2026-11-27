import mongoose from "mongoose";
import { config } from "./index";

const MONGODB_URI = config.mongoDB.uri;

export const isMongoConfigured = Boolean(MONGODB_URI);
export const mongoConfigurationMessage = "MongoDB is not configured. Set MONGODB_URI.";

export function missingMongoResponse() {
  return Response.json({ message: mongoConfigurationMessage }, { status: 503 });
}

type MongooseCache = {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
};

declare global {
  // eslint-disable-next-line no-var
  var mongoose: MongooseCache | undefined;
}

const cached: MongooseCache = global.mongoose || { conn: null, promise: null };

if (!global.mongoose) {
  global.mongoose = cached;
}

async function dbConnect() {
  if (cached.conn) {
    return cached.conn;
  }

  if (!MONGODB_URI) {
    throw new Error(mongoConfigurationMessage);
  }

  if (!cached.promise) {
    cached.promise = mongoose
      .connect(MONGODB_URI, {
        bufferCommands: false,
      })
      .then((mongoose) => {
        return mongoose;
      })
      .catch((error) => {
        cached.promise = null;
        throw error;
      });
  }
  cached.conn = await cached.promise;
  return cached.conn;
}

export default dbConnect;
