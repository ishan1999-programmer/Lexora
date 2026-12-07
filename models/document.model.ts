import mongoose from "mongoose";

const documentSchema = new mongoose.Schema(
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

const Document = mongoose.model("Document", documentSchema);
export default Document;
