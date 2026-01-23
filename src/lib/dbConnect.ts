import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error("Missing MONGODB_URI in .env.local");
}

/**
 * In Next.js dev mode, hot reload can re-run this file.
 * We cache the connection across reloads to prevent multiple connections.
 */
declare global {
  // eslint-disable-next-line no-var
  var mongooseGlobal: {
    conn: typeof mongoose | null;
    promise: Promise<typeof mongoose> | null;
  } | undefined;
}

const cached = global.mongooseGlobal || { conn: null, promise: null };
global.mongooseGlobal = cached;

export async function dbConnect() {
  if (cached.conn) return cached.conn;

  if (!cached.promise) {
    cached.promise = mongoose
      .connect(MONGODB_URI as string, {
        // keep default options, works for local + atlas
        bufferCommands: false
      })
      .then((m) => m);
  }

  cached.conn = await cached.promise;
  return cached.conn;
}
