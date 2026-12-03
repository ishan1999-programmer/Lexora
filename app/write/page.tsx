"use client";
import { useState } from "react";
import DraftEditor from "@/components/features/write/DraftEditor";
import LexoraResult from "@/components/features/write/LexoraResult";

export default function WritePage() {
  const [draftText, setDraftText] = useState<string>("");
  const [resultText, setResultText] = useState<string>("");
  const [isResultGenerating, setIsResultGenerating] = useState<boolean>(false);

  function handleDraftText(text: string) {
    setDraftText(text);
  }

  function handleResultText(text: string) {
    setResultText(text);
  }

  return (
    <div className="w-full max-w-[1500px] px-5 pb-[50px] pt-6 sm:px-7 lg:px-[34px]">
      <header className="mb-5 flex items-center gap-[13px]">
        <div>
          <h1 className="font-heading text-[22px] font-semibold tracking-[-0.5px] text-foreground">
            New writing
          </h1>
          <p className="text-[13px] text-muted-foreground">
            Choose a tool, shape your words, keep what works.
          </p>
        </div>
        {/* <Button
          type="button"
          variant="outline"
          size="xs"
          className="ml-auto h-[30px] rounded-md border-[#393939] bg-[#242424] px-[9px] text-[13px] text-[#deddd8] hover:border-[#4a4a4a] hover:bg-[#303030]"
        >
          Clear
        </Button> */}
      </header>
      <div className="grid grid-cols-1 items-stretch gap-[15px] min-[850px]:grid-cols-2">
        <DraftEditor
          draftText={draftText}
          handleDraftText={handleDraftText}
          handleResultText={handleResultText}
          setIsResultGenerating={setIsResultGenerating}
          isResultGenerating={isResultGenerating}
        />
        <LexoraResult
          resultText={resultText}
          isResultGenerating={isResultGenerating}
          handleDraftText={handleDraftText}
        />
      </div>
    </div>
  );
}
