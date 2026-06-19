import { consolePanelStyles } from "../../styles/CodingStyles";

type Props = {
  output: string;
};

const ConsolePanel = ({ output }: Props) => {
  return (
    <div className={consolePanelStyles.wrapper}>
      <div className={consolePanelStyles.header}>
        <p className={consolePanelStyles.headerTitle}>
          <span className={consolePanelStyles.statusDot} />
          Console Output
        </p>

        <div className={consolePanelStyles.windowControls}>
          <div className={consolePanelStyles.windowDot} />
          <div className={consolePanelStyles.windowDot} />
          <div className={consolePanelStyles.windowDot} />
        </div>
      </div>

      <div className={consolePanelStyles.content}>
        {output ? (
          <pre className={consolePanelStyles.output}>{output}</pre>
        ) : (
          <div className={consolePanelStyles.emptyStateWrapper}>
            <p className={consolePanelStyles.emptyStateText}>
              Run your code to compile outputs inside this console panel...
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ConsolePanel;