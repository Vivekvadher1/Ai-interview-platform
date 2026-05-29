// type Props = {
//   output: string;
// };

// const ConsolePanel = ({
//   output,
// }: Props) => {
//   return (
//     <div className="h-full bg-[#0d1117] border-t border-white/10 p-4 overflow-auto">
//       <p className="text-xs uppercase tracking-wider text-slate-500 mb-3">
//         Console Output
//       </p>

//       <pre className="text-sm text-green-400 whitespace-pre-wrap">
//         {output || "Run code to see output..."}
//       </pre>
//     </div>
//   );
// };

// export default ConsolePanel;

type Props = {
  output: string;
};

const ConsolePanel = ({ output }: Props) => {
  return (
    <div className="h-full bg-[#0d1117] flex flex-col overflow-hidden">
      {/* CONSOLE STATUS BLOCK HEADER */}
      <div className="px-4 py-2.5 border-b border-white/[0.06] bg-[#090d14] flex items-center justify-between shrink-0">
        <p className="text-[10px] sm:text-xs uppercase font-bold tracking-widest text-slate-400 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          Console Output
        </p>
        
        {/* SIMULATED WINDOW CONTROLS FOR VISUAL DEPTH */}
        <div className="flex items-center gap-1.5 opacity-40 hidden sm:flex">
          <div className="w-2 h-2 rounded-full bg-white/40" />
          <div className="w-2 h-2 rounded-full bg-white/40" />
          <div className="w-2 h-2 rounded-full bg-white/40" />
        </div>
      </div>

      {/* TERMINAL CONTENT SCREEN LAYER */}
      <div className="flex-1 p-3 sm:p-4 overflow-y-auto font-mono bg-[#070a0f]/60 selection:bg-violet-500/30">
        {output ? (
          <pre className="text-xs sm:text-sm text-emerald-400 whitespace-pre-wrap break-all leading-relaxed font-mono">
            <span className="text-slate-600 mr-2 select-none">$</span>
            {output}
          </pre>
        ) : (
          <div className="h-full flex items-center justify-center">
            <p className="text-xs sm:text-sm text-slate-500 italic font-sans tracking-wide">
              Run your code to compile outputs inside this console panel...
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ConsolePanel;