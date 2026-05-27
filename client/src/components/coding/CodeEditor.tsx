import Editor from "@monaco-editor/react";

type Props = {
  code: string;
  language: string;
  onChange: (value: string) => void;
};
const CodeEditor = ({ code, language, onChange }: Props) => {
  return (
    <Editor
      height="100%"
      language={language}
      value={code}
      theme="vs-dark"
      onChange={(value) => onChange(value || "")}
      options={{
        fontSize: 15,
        minimap: {
          enabled: false,
        },
        smoothScrolling: true,
        padding: {
          top: 18,
        },
      }}
    />
  );
};

export default CodeEditor;
