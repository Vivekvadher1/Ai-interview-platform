import { useEffect, useState } from "react";
import Editor from "@monaco-editor/react";
import { CodeEditorStyles } from "../../styles/CodingStyles";

type Props = {
  code: string;
  language: string;
  onChange: (value: string) => void;
};

const CodeEditor = ({ code, language, onChange }: Props) => {
  const [isMobile, setIsMobile] = useState(false);

  // Track viewport size dynamically to handle internal editor configurations
  useEffect(() => {
    const checkViewportSize = () => {
      setIsMobile(window.innerWidth < 768); // 768px matches Tailwind's md breakpoint
    };

    // Initial check
    checkViewportSize();

    // Attach resize window listener
    window.addEventListener("resize", checkViewportSize);
    return () => window.removeEventListener("resize", checkViewportSize);
  }, []);

  const savedTheme = localStorage.getItem("editorTheme") || "vs-dark";
  const savedFontSize = Number(localStorage.getItem("fontSize")) || 14;
  const savedTabSize = Number(localStorage.getItem("tabSize")) || 2;

  return (
    <div className={CodeEditorStyles.wrapper}>
      <Editor
        height="100%"
        width="100%"
        language={language}
        value={code}
        theme={savedTheme}
        onChange={(value) => onChange(value || "")}
        options={{
          tabSize: savedTabSize,
          fontSize: isMobile ? 13 : savedFontSize,
          lineHeight: isMobile ? 20 : 24,
          minimap: {
            enabled: false, // Keeps mobile viewports spacious and un-cluttered
          },
          smoothScrolling: true,
          cursorBlinking: "smooth",
          cursorSmoothCaretAnimation: "on",
          padding: {
            top: isMobile ? 12 : 18,
            bottom: isMobile ? 12 : 18,
          },
          automaticLayout: true,
          wordWrap: "on", // Prevents users from having to scroll horizontally on small touch screens
          wrappingIndent: "indent",
          scrollbar: {
            vertical: "visible",
            horizontal: "visible",
            verticalScrollbarSize: isMobile ? 8 : 12,
            horizontalScrollbarSize: isMobile ? 8 : 12,
          },
          hideCursorInOverviewRuler: true,
          overviewRulerBorder: false,
        }}
        loading={
          <div className={CodeEditorStyles.loadingOverlay}>
            <div className={CodeEditorStyles.loadingSpinner} />
            <span className={CodeEditorStyles.loadingText}>Mounting IDE Compiler...</span>
          </div>
        }
      />
    </div>
  );
};

export default CodeEditor;