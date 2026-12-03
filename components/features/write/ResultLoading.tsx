export default function ResultLoading() {
  return (
    <div
      className="flex w-full flex-col gap-3 px-1 py-2"
      role="status"
      aria-busy="true"
      aria-label="Lexora is preparing your result"
    >
      <span className="sr-only">Lexora is preparing your result</span>
      <div className="result-shimmer-line w-[92%]" />
      <div className="result-shimmer-line w-full [animation-delay:100ms]" />
      <div className="result-shimmer-line w-[64%] [animation-delay:200ms]" />
      <div className="result-shimmer-line w-[84%] [animation-delay:300ms]" />
      <div className="result-shimmer-line w-[54%] [animation-delay:400ms]" />
    </div>
  );
}
