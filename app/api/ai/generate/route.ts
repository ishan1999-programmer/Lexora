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
      return Response.json(
        { success: false, message: "Unauthorized" },
        { status: 401 },
      );
    }
    const { text, operation, options } = await request.json();
    const input = createPrompt(text, operation, options);
    const { resultText, resultTitle } = await getGeminiResult(input);

    return NextResponse.json(
      {
        success: true,
        data: { resultText, resultTitle, operation },
      },
      { status: 201 },
    );
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: "An unexpected error occurred while generating response",
      },
      { status: 500 },
    );
  }
}
