import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI as string;

async function dbConnect() {
  try {
    await mongoose.connect(MONGODB_URI);
  } catch (error) {
    throw error;
  }
}

export default dbConnect;
