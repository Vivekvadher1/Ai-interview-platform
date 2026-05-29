// type Props = {
//   language: string;
//   setLanguage: (lang: string) => void;
//   running: boolean;
//   onRun: () => void;
//   onSubmit: () => void;
// };

// const CodingToolbar = ({
//   language,
//   setLanguage,
//   running,
//   onRun,
//   onSubmit,
// }: Props) => {
//   return (
//     <div className="h-14 border-b border-white/10 bg-[#0d1117] flex items-center justify-between px-4">
//       <select
//         value={language}
//         onChange={(e) => setLanguage(e.target.value)}
//         className="bg-black/30 border border-white/10 rounded-lg px-3 py-2 text-sm text-white outline-none"
//       >
//         <option value="javascript">JavaScript</option>

//         <option value="python">Python</option>

//         <option value="cpp">C++</option>
//       </select>

//       <div className="flex items-center gap-3">
//         <button
//           onClick={onRun}
//           disabled={running}
//           className="
//           px-4 py-2 rounded-lg
//           bg-white/5 border border-white/10
//           text-sm font-semibold text-slate-200
//           hover:bg-white/10 transition
//           disabled:opacity-40
//           disabled:cursor-not-allowed
//           "
//         >
//           {running ? "Running..." : "Run Code"}
//         </button>

//         <button
//           onClick={onSubmit}
//           className="px-4 py-2 rounded-lg
//            bg-gradient-to-r from-violet-600 to-fuchsia-600 
//            text-sm cursor-pointer
//            font-bold text-white hover:opacity-90 transition"
//         >
//           Submit
//         </button>
//       </div>
//     </div>
//   );
// };

// export default CodingToolbar;


type Props = {
  language: string;
  setLanguage: (lang: string) => void;
  running: boolean;
  onRun: () => void;
  onSubmit: () => void;
};

const CodingToolbar = ({
  language,
  setLanguage,
  running,
  onRun,
  onSubmit,
}: Props) => {
  return (
    <div 
      className="
        min-h-14 sm:h-14 
        py-2.5 sm:py-0
        border-b border-white/10 
        bg-[#0d1117] 
        flex flex-col sm:flex-row sm:items-center justify-between 
        gap-3 sm:gap-0
        px-4 
        shrink-0
      "
    >
      {/* LANGUAGE SELECTOR */}
      <div className="w-full sm:w-auto">
        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          className="
            w-full sm:w-auto
            bg-black/30 border border-white/10 
            rounded-lg 
            px-3 py-2 
            text-xs sm:text-sm 
            text-white 
            outline-none 
            cursor-pointer 
            focus:border-violet-500/50 
            transition
          "
        >
          <option value="javascript" className="bg-[#0d1117] text-white">JavaScript</option>
          <option value="python" className="bg-[#0d1117] text-white">Python</option>
          <option value="cpp" className="bg-[#0d1117] text-white">C++</option>
        </select>
      </div>

      {/* ACTION CONTROLS CONTAINER */}
      <div className="flex items-center justify-end gap-2.5 sm:gap-3 w-full sm:w-auto">
        {/* RUN BUTTON */}
        <button
          onClick={onRun}
          disabled={running}
          className="
            flex-1 sm:flex-none
            text-center
            px-3 py-2 sm:px-4 sm:py-2 
            rounded-lg
            bg-white/5 border border-white/10
            text-xs sm:text-sm font-semibold text-slate-200
            hover:bg-white/10 transition active:scale-[0.98]
            disabled:opacity-40
            disabled:cursor-not-allowed
            disabled:active:scale-100
          "
        >
          {running ? (
            <div className="flex items-center justify-center gap-2">
              <div className="w-3.5 h-3.5 border-2 border-slate-400 border-t-transparent rounded-full animate-spin" />
              <span>Running...</span>
            </div>
          ) : (
            "Run Code"
          )}
        </button>

        {/* SUBMIT BUTTON */}
        <button
          onClick={onSubmit}
          className="
            flex-1 sm:flex-none
            text-center
            px-3 py-2 sm:px-4 sm:py-2 
            rounded-lg
            bg-gradient-to-r from-violet-600 to-fuchsia-600 
            text-xs sm:text-sm font-bold text-white 
            hover:opacity-90 transition active:scale-[0.98]
            cursor-pointer
          "
        >
          Submit Code
        </button>
      </div>
    </div>
  );
};

export default CodingToolbar;