import Editor, { loader } from "@monaco-editor/react";
import * as monaco from "monaco-editor";
import EditorWorker from "monaco-editor/editor/editor.worker.js?worker";
import { LANGUAGES } from "../game/constants.js";

self.MonacoEnvironment = { getWorker: () => new EditorWorker() };
loader.config({ monaco });

export default function CodeEditorWrapper({
  language = "python",
  value,
  onChange,
  height = "460px",
  fontSize = 14,
  readOnly = false,
}) {
  const monacoLang = LANGUAGES.find((l) => l.key === language)?.monaco ?? "plaintext";
  return (
    <div className="rounded-md overflow-hidden border border-starlight/15 bg-void shadow-hud">
      <Editor
        height={height}
        theme="vs-dark"
        language={monacoLang}
        value={value}
        onChange={(v) => onChange?.(v ?? "")}
        loading={<p className="p-4 font-mono text-xs text-mist">Loading editor...</p>}
        options={{
          readOnly,
          editContext: false,
          ariaLabel: "Mission code editor",
          minimap: { enabled: false },
          fontSize,
          lineHeight: Math.round(fontSize * 1.55),
          tabSize: 4,
          insertSpaces: true,
          automaticLayout: true,
          scrollBeyondLastLine: false,
          lineNumbers: "on",
          folding: true,
          autoIndent: "full",
          matchBrackets: "always",
          padding: { top: 14, bottom: 14 },
        }}
      />
    </div>
  );
}
