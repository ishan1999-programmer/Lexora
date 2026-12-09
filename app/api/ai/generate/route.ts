import { NextResponse } from "next/server";
import getGeminiResult from "@/lib/gemini";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import * as z from "zod";
import dbConnect from "@/lib/mongodb";
import History from "@/models/history.model";

const inputSchema = z.discriminatedUnion("operation", [
  z.object({
    text: z.string().nonempty("Cannot be empty"),
    operation: z.literal("summarize"),
    options: z
      .object({
        Length: z.enum(["Concise", "Balanced", "Detailed"]),
        Format: z.enum(["Paragraph", "Bullet Points"]),
      })
      .strict(),
  }),
  z.object({
    text: z.string().nonempty("Cannot be empty"),
    operation: z.literal("improveWriting"),
    options: z
      .object({
        Focus: z.enum([
          "Clarity and flow",
          "Grammar",
          "Conciseness",
          "Professional polish",
        ]),
      })
      .strict(),
  }),
  z.object({
    text: z.string().nonempty("Cannot be empty"),
    operation: z.literal("changeTone"),
    options: z
      .object({
        Tone: z.enum([
          "Professional",
          "Friendly",
          "Confident",
          "Academic",
          "Empathetic",
        ]),
      })
      .strict(),
  }),
  z.object({
    text: z.string().nonempty("Cannot be empty"),
    operation: z.literal("generateEmail"),
    options: z
      .object({
        Purpose: z.enum([
          "Follow-up",
          "Introduction",
          "Request",
          "Announcement",
        ]),
        Tone: z.enum(["Warm and professional", "Friendly", "Formal"]),
        Subject: z.enum(["yes", "no"]),
      })
      .strict(),
  }),
  z.object({
    text: z.string().nonempty("Cannot be empty"),
    operation: z.literal("translate"),
    options: z
      .object({
        From: z.enum(["English", "Hindi", "Spanish", "French"]),
        To: z.enum(["English", "Hindi", "Spanish", "French"]),
      })
      .strict(),
  }),
]);

type Input = z.infer<typeof inputSchema>;

function createPrompt({ text, operation, options }: Input) {
  const prompt = `text = ${text}
operation = ${operation}
Options = ${JSON.stringify(options)}`;
  return prompt;
}

export async function POST(request: Request) {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session) {
      return Response.json(
        { success: false, message: "Unauthorized" },
        { status: 401 },
      );
    }
    const body = await request.json();
    const validatedBody = inputSchema.parse(body);
    const input = createPrompt(validatedBody);
    const { resultText, resultTitle } = await getGeminiResult(input);

    const { id: user } = session.user;

    await dbConnect();

    await History.create({
      user,
      title: resultTitle,
      original: validatedBody.text,
      response: resultText,
      operation: validatedBody.operation,
    });

    return NextResponse.json(
      {
        success: true,
        data: { resultText, resultTitle, operation: validatedBody.operation },
      },
      { status: 201 },
    );
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        {
          success: false,
          message: "Input Invalid",
        },
        { status: 400 },
      );
    }
    return NextResponse.json(
      {
        success: false,
        message: "An unexpected error occurred while generating response",
      },
      { status: 500 },
    );
  }
}
