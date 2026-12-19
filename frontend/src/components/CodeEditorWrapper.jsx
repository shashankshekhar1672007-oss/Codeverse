import Editor, { loader } from "@monaco-editor/react";
import * as monaco from "monaco-editor/editor/editor.api";
import "monaco-editor/editor/browser/coreCommands";
import "monaco-editor/editor/browser/widget/codeEditor/codeEditorWidget";
import "monaco-editor/editor/contrib/bracketMatching/browser/bracketMatching";
import "monaco-editor/editor/contrib/clipboard/browser/clipboard";
import "monaco-editor/editor/contrib/comment/browser/comment";
import "monaco-editor/editor/contrib/contextmenu/browser/contextmenu";
import "monaco-editor/editor/contrib/cursorUndo/browser/cursorUndo";
import "monaco-editor/editor/contrib/find/browser/findController";
import "monaco-editor/editor/contrib/folding/browser/folding";
import "monaco-editor/editor/contrib/indentation/browser/indentation";
import "monaco-editor/editor/contrib/linesOperations/browser/linesOperations";
import "monaco-editor/editor/contrib/multicursor/browser/multicursor";
import "monaco-editor/editor/contrib/wordHighlighter/browser/wordHighlighter";
import "monaco-editor/editor/contrib/wordOperations/browser/wordOperations";
import "monaco-editor/languages/definitions/cpp/register";
import "monaco-editor/languages/definitions/python/register";
import "monaco-editor/languages/definitions/java/register";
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
