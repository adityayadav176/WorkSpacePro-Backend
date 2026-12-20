import mongoose from "mongoose"
import { configDotenv } from "dotenv";
configDotenv()

const connectToMongo = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to Mongo successfully");
  } catch (error) {
    console.error("Mongo connection error:", error.message);
    process.exit(1);
  }
};

console.log("mongodb uri", process.env.MONGO_URI);

export {
  connectToMongo
}