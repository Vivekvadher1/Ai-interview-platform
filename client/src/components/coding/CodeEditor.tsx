import { useEffect, useState } from "react";
import Editor from "@monaco-editor/react";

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
    <div className="w-full h-full relative overflow-hidden bg-[#1e1e1e]">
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
          // CRITICAL FOR RESPONSIVENESS: Forces Monaco to redrawn canvas when parent grid container resizes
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
          <div className="absolute inset-0 flex items-center justify-center bg-[#1e1e1e] text-slate-400 gap-2.5">
            <div className="w-4 h-4 border-2 border-violet-500 border-t-transparent rounded-full animate-spin" />
            <span className="text-xs font-mono tracking-wide">Mounting IDE Compiler...</span>
          </div>
        }
      />
    </div>
  );
};

export default CodeEditor;