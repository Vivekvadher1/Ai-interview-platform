import { RotateCcw } from "lucide-react";

interface CodingFiltersProps {
  verdictFilter: string;
  languageFilter: string;
  languages: string[];
  onVerdictChange: (value: string) => void;
  onLanguageChange: (value: string) => void;
  onReset?: () => void;
}

const filterStyles = {
  wrapper:
    "flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto",
  select:
    "min-w-[180px] h-11 px-4 rounded-xl bg-slate-900/80 border border-white/10 text-slate-300 text-sm backdrop-blur-md outline-none transition-all duration-200 hover:border-cyan-500/40 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20",
  resetButton:
    "h-11 px-4 rounded-xl flex items-center justify-center gap-2 border border-slate-700 text-slate-300 text-sm transition-all duration-200 hover:border-cyan-500 hover:text-white hover:bg-cyan-500/10 active:scale-[0.98]",
};

const Filters = ({
  verdictFilter,
  languageFilter,
  languages,
  onVerdictChange,
  onLanguageChange,
  onReset,
}: CodingFiltersProps) => {
  return (
    <div className={filterStyles.wrapper}>
      <select
        value={verdictFilter}
        onChange={(e) => onVerdictChange(e.target.value)}
        className={filterStyles.select}
      >
        <option value="all">All Verdicts</option>
        <option value="Accepted">Accepted</option>
        <option value="Partially Accepted">Partially Accepted</option>
        <option value="Wrong Answer">Wrong Answer</option>
        <option value="Runtime Error">Runtime Error</option>
        <option value="Compilation Error">Compilation Error</option>
      </select>

      <select
        value={languageFilter}
        onChange={(e) => onLanguageChange(e.target.value)}
        className={filterStyles.select}
      >
        <option value="all">All Languages</option>

        {languages.map((language) => (
          <option key={language} value={language}>
            {language}
          </option>
        ))}
      </select>

      {onReset && (
        <button onClick={onReset} className={filterStyles.resetButton}>
          <RotateCcw size={16} />
          Reset
        </button>
      )}
    </div>
  );
};

export default Filters;
