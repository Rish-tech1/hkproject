import mongoose from 'mongoose';

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/hk_consultancy';

if (!MONGODB_URI) {
  throw new Error('Please define the MONGODB_URI environment variable inside .env.local');
}

interface MongooseGlobal {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
  isMock: boolean;
}

declare global {
  // eslint-disable-next-line no-var
  var mongooseGlobal: MongooseGlobal | undefined;
}

let cached = global.mongooseGlobal;

if (!cached) {
  cached = global.mongooseGlobal = { conn: null, promise: null, isMock: false };
}

export function isMockDatabase(): boolean {
  return cached?.isMock || false;
}

export async function connectToDatabase() {
  if (cached && cached.isMock) {
    return null;
  }

  if (cached && cached.conn) {
    return cached.conn;
  }

  if (cached && !cached.promise) {
    // Fail fast in 2.5 seconds if MongoDB is not running, to fall back cleanly
    const opts = {
      bufferCommands: false,
      serverSelectionTimeoutMS: 2500, 
    };

    cached.promise = mongoose.connect(MONGODB_URI, opts).then((mongooseInstance) => {
      return mongooseInstance;
    });
  }

  try {
    if (cached) {
      cached.conn = await cached.promise;
    }
  } catch (e) {
    console.warn('--- DATABASE CONNECTION FAILED ---');
    console.warn('MongoDB was not reachable. Switching to local JSON fallback database.');
    console.warn(e);
    console.warn('----------------------------------');
    if (cached) {
      cached.promise = null;
      cached.conn = null;
      cached.isMock = true;
    }
    return null;
  }

  return cached?.conn;
}
