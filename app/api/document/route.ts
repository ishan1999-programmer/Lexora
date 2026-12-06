import { NextResponse } from "next/server";
import getGeminiResult from "@/lib/gemini";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";

function createPrompt(
  text: string,
  operation: string,
  options: Record<string, string>,
) {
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
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }
    const { text, operation, options } = await request.json();
    const input = createPrompt(text, operation, options);

    const result = await getGeminiResult(input);

    return NextResponse.json(
      { message: "Data received successfully", result },
      { status: 201 },
    );
  } catch (error) {
    return NextResponse.json(
      { error: "Invalid request payload" },
      { status: 400 },
    );
  }
}
