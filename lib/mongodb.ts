import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI as string;

async function dbConnect() {
  await mongoose.connect(MONGODB_URI);
  return mongoose;
}

export default dbConnect;
