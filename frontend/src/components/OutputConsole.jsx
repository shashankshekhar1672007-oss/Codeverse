export default function OutputConsole({ output = "", isRunning = false }) {
  return (
    <pre
      className="p-3.5 rounded-md bg-void/90 border border-starlight/10 font-mono text-xs text-starlight/90 min-h-24 max-h-56 overflow-y-auto cosmic-scroll whitespace-pre-wrap"
      aria-live="polite"
    >
      {isRunning ? "Running code..." : output || "Run or submit your code to view output."}
    </pre>
  );
}
