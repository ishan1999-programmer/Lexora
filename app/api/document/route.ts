import { NextResponse } from "next/server";
import getGeminiResult from "@/lib/gemini";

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
    const { text, operation, options } = await request.json();
    const input = createPrompt(text, operation, options);
    console.log(input);

    const result = await getGeminiResult(input);

    return NextResponse.json(
      { message: "Data received successfully",result },
      { status: 201 },
    );
  } catch (error) {
    return NextResponse.json(
      { error: "Invalid request payload" },
      { status: 400 },
    );
  }
}
