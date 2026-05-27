type Props = {
  output: string;
};

const ConsolePanel = ({
  output,
}: Props) => {
  return (
    <div className="h-full bg-[#0d1117] border-t border-white/10 p-4 overflow-auto">
      <p className="text-xs uppercase tracking-wider text-slate-500 mb-3">
        Console Output
      </p>

      <pre className="text-sm text-green-400 whitespace-pre-wrap">
        {output || "Run code to see output..."}
      </pre>
    </div>
  );
};

export default ConsolePanel;