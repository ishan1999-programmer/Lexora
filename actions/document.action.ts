"use server";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import dbConnect from "@/lib/mongodb";
import * as z from "zod";
import Document from "@/models/document.model";

interface Document {
  title: string;
  response: string;
  operation:
    | "summarize"
    | "improveWriting"
    | "changeTone"
    | "generateEmail"
    | "translate";
}

const documentSchema = z.object({
  title: z.string(),
  response: z.string(),
  operation: z.enum([
    "summarize",
    "improveWriting",
    "changeTone",
    "generateEmail",
    "translate",
  ]),
});

export async function createDocument(document: Document) {
  try {
    console.log("hiiii");
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session) {
      return {
        success: false,
        message: "Unauthorized",
      };
    }
    const { title, response, operation } = documentSchema.parse(document);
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
