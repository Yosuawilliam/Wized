import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';

let mongoMemoryServer: MongoMemoryServer | null = null;

export const connectDB = async () => {
  try {
    const customUri = process.env.MONGO_URI;
    
    if (customUri) {
      console.log(`[Database] Connecting to MongoDB at ${customUri}...`);
      await mongoose.connect(customUri);
      console.log('[Database] Connected to custom MongoDB instance.');
    } else {
      console.log('[Database] No custom MONGO_URI provided. Initializing MongoDB Memory Server...');
      mongoMemoryServer = await MongoMemoryServer.create();
      const uri = mongoMemoryServer.getUri();
      console.log(`[Database] MongoDB Memory Server running at ${uri}`);
      await mongoose.connect(uri);
      console.log('[Database] Connected to In-Memory MongoDB successfully.');
    }
  } catch (error) {
    console.error('[Database] MongoDB connection error:', error);
    process.exit(1);
  }
};
