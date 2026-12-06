import DocumentEditor from "@/components/features/documents/DocumentEditor";

// function DocumentToolbar() {
//   return (
//     <div className="flex flex-wrap items-center gap-2 border-b border-[#2b2b2b] pb-4">
//       <div className="flex min-w-0 flex-1 items-center gap-2 text-[13px] text-[#c7c4bd]">
//         <Button
//           type="button"
//           variant="ghost"
//           size="icon-xs"
//           aria-label="Back to documents"
//           className="size-7 shrink-0 rounded-md text-[#92908b] hover:bg-[#2a2a2a]"
//         >
//           <ArrowLeft size={14} />
//         </Button>
//         <span className="shrink-0 text-[#99968f]">My documents</span>
//         <span className="text-[#6c6b68]">/</span>
//         <span className="truncate text-[#ddd]">Q3 product launch announcement</span>
//         <span className="ml-1 shrink-0 text-[12px] text-[#85827c]">· Saved</span>
//       </div>
//       <Button
//         type="button"
//         variant="outline"
//         size="xs"
//         className="h-[30px] rounded-md border-[#393939] bg-[#242424] px-[9px] text-[13px] text-[#deddd8] hover:border-[#4a4a4a] hover:bg-[#303030]"
//       >
//         <Sparkles size={12} className="text-primary" />
//         AI assist
//       </Button>
//       <Button
//         type="button"
//         variant="ghost"
//         size="icon-sm"
//         aria-label="Document options"
//         className="size-[31px] rounded-md text-[#92908b] hover:border hover:border-[#363636] hover:bg-[#2a2a2a] hover:text-foreground"
//       >
//         <MoreHorizontal size={16} />
//       </Button>
//     </div>
//   );
// }

export default function DocumentPage() {
  return (
    <div className="w-full px-5 pb-[72px] pt-[27px] sm:px-8 lg:px-[42px]">
      {/* <DocumentToolbar /> */}
      <DocumentEditor />
    </div>
  );
}
