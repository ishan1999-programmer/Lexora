import { NextResponse } from "next/server";
import getGeminiResult from "@/lib/gemini";

function createPrompt(
  text: string,
  operation: string,
  options: { value: string; label: string }[],
) {
  let optionsLine = ``;
  options.forEach((option) => {
    optionsLine =
      optionsLine +
      `
    - ${option.label} = ${option.value}`;
  });
  const prompt = `text = ${text}
operation = ${operation}
Options = ${optionsLine}`;
  return prompt;
}

export async function POST(request: Request) {
  try {
    const { text, operation, options } = await request.json();
    const input = createPrompt(text, operation, options);
    const result = await getGeminiResult(input);

    console.log(result);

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
