import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

// MongoDB connection function
const connectDB = async () => {
  try {
    // Use the MongoDB URI directly from the environment variable
    const uri = process.env.MONGODB_URI;
    
    if (!uri) {
      throw new Error("MongoDB URI is not defined in environment variables");
    }
    
    console.log("Connecting to MongoDB...");
    console.log("MongoDB URI:", uri.replace(/:[^:@]+@/, ':****@')); // Hide password in logs
    
    // Set mongoose debug mode to see all queries
    mongoose.set('debug', true);
    
    const conn = await mongoose.connect(uri);
    
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ MongoDB connection failed:`, error);
    console.error("Error details:", {
      name: error.name,
      message: error.message,
      code: error.code,
      errno: error.errno,
      syscall: error.syscall,
      hostname: error.hostname
    });
    process.exit(1);
  }
};

// Connect to MongoDB
connectDB();

// Export mongoose for use in other files
export { mongoose };