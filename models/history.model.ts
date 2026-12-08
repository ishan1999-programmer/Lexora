import mongoose from "mongoose";
import type { Operation } from "@/types/operation";

interface HistoryRecord {
  user: mongoose.Types.ObjectId;
  title: string;
  original: string;
  response: string;
  operation: Operation;
  createdAt: Date;
  updatedAt: Date;
}

const historySchema = new mongoose.Schema<HistoryRecord>(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    original: {
      type: String,
      required: true,
    },
    response: {
      type: String,
      required: true,
    },
    operation: {
      type: String,
      enum: [
        "summarize",
        "improveWriting",
        "changeTone",
        "generateEmail",
        "translate",
      ],
      required: true,
    },
  },
  { timestamps: true },
);

const History =
  (mongoose.models.History as mongoose.Model<HistoryRecord> | undefined) ??
  mongoose.model<HistoryRecord>("History", historySchema);
export default History;
