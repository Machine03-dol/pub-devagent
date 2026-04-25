export default function Loading() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-160px)] bg-ai-terminal">
      <div className="relative">
        <div className="h-24 w-24 rounded-full border-t-2 border-b-2 border-brand-500 animate-spin"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="h-16 w-16 rounded-full border-r-2 border-l-2 border-brand-400/50 animate-spin-reverse"></div>
        </div>
      </div>
      <div className="mt-8 text-center">
        <h2 className="text-xl font-black text-white uppercase tracking-widest animate-pulse">Initializing Interface</h2>
        <p className="text-[10px] text-gray-500 font-mono mt-2 uppercase">Connecting to reasoning engine...</p>
      </div>
    </div>
  );
}
