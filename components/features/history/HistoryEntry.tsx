import { Dispatch, SetStateAction } from "react";

type Operation =
  | "summarize"
  | "improveWriting"
  | "changeTone"
  | "generateEmail"
  | "translate";

const operationLabels: Record<Operation, OperationLabel> = {
  summarize: "Summarize",
  improveWriting: "Improve Writing",
  changeTone: "Change Tone",
  generateEmail: "Generate Email",
  translate: "Translate",
};

interface HistoryItem {
  id: string;
  title: string;
  operation: Operation;
  date: string;
  original: string;
  response: string;
}

type OperationLabel =
  | "Summarize"
  | "Improve Writing"
  | "Change Tone"
  | "Generate Email"
  | "Translate";

interface HistoryEntryProps {
  id: string;
  title: string;
  operation: Operation;
  date: string;
  original: string;
  response: string;
  setIsDialogOpen: Dispatch<SetStateAction<boolean>>;
  setDialogData: Dispatch<SetStateAction<HistoryItem>>;
}

export default function HistoryEntry({
  id,
  title,
  operation,
  date,
  original,
  response,
  setIsDialogOpen,
  setDialogData,
}: HistoryEntryProps) {
  return (
    <div
      className="grid grid-cols-[minmax(100px,125px)_minmax(0,1fr)_30px] items-start gap-3 px-2 py-4 transition-colors hover:bg-[#202020] sm:gap-[17px] cursor-pointer"
      onClick={() => {
        setIsDialogOpen(true);
        setDialogData({
          id,
          operation,
          title,
          original,
          response,
          date,
        });
      }}
    >
      <div>
        <h2 className="text-[13px] font-semibold text-[#b6bc83]">
          {operationLabels[operation]}
        </h2>
        <time className="mt-[5px] block text-[12px] text-[#777]">{date}</time>
      </div>
      <div className="min-w-0 text-[13px] leading-[1.55] text-[#bbb8b2]">
        <p className="line-clamp-2">
          <strong className="font-medium text-[#777]">Original</strong>
          <span> · {original}</span>
        </p>
        <p className="mt-[5px] line-clamp-2 text-[#8f8c86]">
          <strong className="font-medium text-[#777]">Response</strong>
          <span> · {response}</span>
        </p>
      </div>
    </div>
  );
}
