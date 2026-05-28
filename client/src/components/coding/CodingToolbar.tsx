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
    <div className="h-14 border-b border-white/10 bg-[#0d1117] flex items-center justify-between px-4">
      <select
        value={language}
        onChange={(e) => setLanguage(e.target.value)}
        className="bg-black/30 border border-white/10 rounded-lg px-3 py-2 text-sm text-white outline-none"
      >
        <option value="javascript">JavaScript</option>

        <option value="python">Python</option>

        <option value="cpp">C++</option>
      </select>

      <div className="flex items-center gap-3">
        <button
          onClick={onRun}
          disabled={running}
          className="
          px-4 py-2 rounded-lg
          bg-white/5 border border-white/10
          text-sm font-semibold text-slate-200
          hover:bg-white/10 transition
          disabled:opacity-40
          disabled:cursor-not-allowed
          "
        >
          {running ? "Running..." : "Run Code"}
        </button>

        <button
          onClick={onSubmit}
          className="px-4 py-2 rounded-lg
           bg-gradient-to-r from-violet-600 to-fuchsia-600 
           text-sm cursor-pointer
           font-bold text-white hover:opacity-90 transition"
        >
          Submit
        </button>
      </div>
    </div>
  );
};

export default CodingToolbar;
