import mongoose from "mongoose";

async function dbConnect() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || "");
  } catch (error) {
    throw error;
  }
}

export default dbConnect;
