export const operationValues = [
  "summarize",
  "improveWriting",
  "changeTone",
  "generateEmail",
  "translate",
] as const;

export type Operation = (typeof operationValues)[number];

export type OperationLabel =
  | "Summarize"
  | "Improve Writing"
  | "Change Tone"
  | "Generate Email"
  | "Translate";

export const operationLabels: Record<Operation, OperationLabel> = {
  summarize: "Summarize",
  improveWriting: "Improve Writing",
  changeTone: "Change Tone",
  generateEmail: "Generate Email",
  translate: "Translate",
};
