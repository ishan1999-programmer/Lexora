import mongoose from "mongoose";
import type { Operation } from "@/types/operation";

interface DocumentRecord {
  user: mongoose.Types.ObjectId;
  title: string;
  response: string;
  operation: Operation;
  createdAt: Date;
  updatedAt: Date;
}

const documentSchema = new mongoose.Schema<DocumentRecord>(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
    },
    title: {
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

const Document =
  (mongoose.models.Document as mongoose.Model<DocumentRecord> | undefined) ??
  mongoose.model<DocumentRecord>("Document", documentSchema);
export default Document;
