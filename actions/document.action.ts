"use server";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import dbConnect from "@/lib/mongodb";
import * as z from "zod";
import Document from "@/models/document.model";
import mongoose from "mongoose";

interface CreateDocument {
  title: string;
  response: string;
  operation:
    | "summarize"
    | "improveWriting"
    | "changeTone"
    | "generateEmail"
    | "translate";
}

interface UpdateDocument {
  title: string;
  response: string;
  id: string;
}

const createDocumentSchema = z.object({
  title: z.string().nonempty("Cannot be empty"),
  response: z.string().nonempty("Cannot be empty"),
  operation: z.enum([
    "summarize",
    "improveWriting",
    "changeTone",
    "generateEmail",
    "translate",
  ]),
});

const updateDocumentSchema = z.object({
  title: z.string(),
  response: z.string(),
  id: z.string().refine((val) => mongoose.isValidObjectId(val), {
    message: "Invalid MongoDB ObjectId",
  }),
});

export async function createDocument(document: CreateDocument) {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session) {
      return {
        success: false,
        message: "Unauthorized",
      };
    }
    const { title, response, operation } = createDocumentSchema.parse(document);
    const { id: user } = session.user;

    await dbConnect();

    await Document.create({ user, title, response, operation });
    return {
      success: true,
      message: "Document created",
    };
  } catch (error) {
    if (error instanceof z.ZodError) {
      return {
        success: false,
        message: "Document invalid",
      };
    }

    return {
      success: false,
      message: "Document creation failed",
    };
  }
}

export async function updateDocument(document: UpdateDocument) {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session) {
      return {
        success: false,
        message: "Unauthorized",
      };
    }
    const {
      title,
      response,
      id: documentId,
    } = updateDocumentSchema.parse(document);
    const { id: user } = session.user;

    await dbConnect();

    const updatedDocument = await Document.findOneAndUpdate(
      { user, _id: documentId },
      { title, response },
      { new: true },
    );

    if (!updatedDocument) {
      return {
        success: false,
        message: "Document not found",
      };
    }
    return {
      success: true,
      message: "Document updated",
    };
  } catch (error) {
    if (error instanceof z.ZodError) {
      return {
        success: false,
        message: "Document invalid",
      };
    }

    return {
      success: false,
      message: "Document updation failed",
    };
  }
}
