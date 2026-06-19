import { codingToolbarStyles } from "../../styles/CodingStyles";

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
    <div className={codingToolbarStyles.container}>
      <div className={codingToolbarStyles.languageWrapper}>
        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          className={codingToolbarStyles.select}
        >
          <option value="javascript" className={codingToolbarStyles.option}>
            JavaScript
          </option>

          <option value="python" className={codingToolbarStyles.option}>
            Python
          </option>

          <option value="cpp" className={codingToolbarStyles.option}>
            C++
          </option>
        </select>
      </div>

      <div className={codingToolbarStyles.actions}>
        <button
          onClick={onRun}
          disabled={running}
          className={codingToolbarStyles.runButton}
        >
          {running ? (
            <div className={codingToolbarStyles.runLoading}>
              <div className={codingToolbarStyles.spinner} />
              <span>Running...</span>
            </div>
          ) : (
            "Run Code"
          )}
        </button>

        <button
          onClick={onSubmit}
          className={codingToolbarStyles.submitButton}
        >
          Submit Code
        </button>
      </div>
    </div>
  );
};

export default CodingToolbar;