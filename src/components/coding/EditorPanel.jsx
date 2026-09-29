import { useState } from 'react';
import Editor from '@monaco-editor/react';
import {
  Play,
  Send,
  RotateCcw,
  Copy,
  Check,
  Code,
  Terminal,
  ZoomIn,
  ZoomOut,
  Keyboard,
} from 'lucide-react';

const SUPPORTED_LANGUAGES = [
  { id: 'javascript', label: 'JavaScript (Node.js)' },
  { id: 'python', label: 'Python 3' },
  { id: 'cpp', label: 'C++ (GCC)' },
  { id: 'java', label: 'Java (OpenJDK)' },
];

function EditorPanel({
  code,
  language = 'javascript',
  onLanguageChange,
  onCodeChange,
  onReset,
  onRun,
  onSubmit,
  isRunning,
  isSubmitting,
  showCustomInput,
  onToggleCustomInput,
}) {
  const [fontSize, setFontSize] = useState(14);
  const [copied, setCopied] = useState(false);
  const [showShortcuts, setShowShortcuts] = useState(false);

  const handleCopy = () => {
    if (!code) return;
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const isBusy = isRunning || isSubmitting;
  const isCodeEmpty = !code || code.trim().length === 0;

  return (
    <div className="flex flex-col h-full bg-slate-950 border-r border-slate-800 text-slate-200">
      {/* Editor Top Bar: Language selector & Editor Utility Tools */}
      <div className="flex items-center justify-between px-3 py-2 bg-slate-900 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <Code className="w-4 h-4 text-cyan-400" />
          <select
            value={language}
            onChange={(e) => onLanguageChange(e.target.value)}
            disabled={isBusy}
            className="bg-slate-800 border border-slate-700 rounded-md px-2.5 py-1 text-xs font-medium text-slate-200 focus:outline-none focus:border-cyan-500 cursor-pointer disabled:opacity-50"
            title="Select Programming Language"
          >
            {SUPPORTED_LANGUAGES.map((lang) => (
              <option key={lang.id} value={lang.id}>
                {lang.label}
              </option>
            ))}
          </select>
        </div>

        {/* Action icons */}
        <div className="flex items-center gap-1.5 text-xs text-slate-400">
          <button
            type="button"
            onClick={() => setFontSize((s) => Math.max(11, s - 1))}
            className="p-1.5 rounded hover:bg-slate-800 hover:text-white transition-colors"
            title="Decrease Font Size"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <span className="font-mono text-[11px] min-w-[24px] text-center text-slate-400">
            {fontSize}px
          </span>
          <button
            type="button"
            onClick={() => setFontSize((s) => Math.min(22, s + 1))}
            className="p-1.5 rounded hover:bg-slate-800 hover:text-white transition-colors"
            title="Increase Font Size"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>

          <div className="h-4 w-[1px] bg-slate-800 mx-1" />

          <button
            type="button"
            onClick={handleCopy}
            className="p-1.5 rounded hover:bg-slate-800 hover:text-white transition-colors flex items-center gap-1"
            title="Copy Code"
          >
            {copied ? (
              <Check className="w-3.5 h-3.5 text-emerald-400" />
            ) : (
              <Copy className="w-3.5 h-3.5" />
            )}
          </button>

          <button
            type="button"
            onClick={onReset}
            disabled={isBusy}
            className="p-1.5 rounded hover:bg-slate-800 hover:text-amber-400 transition-colors flex items-center gap-1 disabled:opacity-50"
            title="Reset code to starter template"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={() => setShowShortcuts(!showShortcuts)}
            className={`p-1.5 rounded transition-colors ${
              showShortcuts ? 'bg-slate-800 text-cyan-400' : 'hover:bg-slate-800 hover:text-white'
            }`}
            title="Keyboard Shortcuts"
          >
            <Keyboard className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Keyboard Shortcuts Helper Drawer */}
      {showShortcuts && (
        <div className="bg-slate-900/90 border-b border-slate-800 px-4 py-2 text-xs text-slate-300 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 bg-slate-800 border border-slate-700 rounded text-[10px] font-mono">
                Ctrl+Enter
              </kbd>{' '}
              Run Code
            </span>
            <span className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 bg-slate-800 border border-slate-700 rounded text-[10px] font-mono">
                Ctrl+Shift+Enter
              </kbd>{' '}
              Submit Solution
            </span>
          </div>
          <button
            type="button"
            onClick={() => setShowShortcuts(false)}
            className="text-slate-400 hover:text-white text-xs"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Monaco Editor Canvas */}
      <div className="flex-1 relative min-h-[300px]">
        <Editor
          height="100%"
          language={language}
          value={code}
          onChange={(val) => onCodeChange(val ?? '')}
          theme="vs-dark"
          options={{
            minimap: { enabled: false },
            fontSize,
            lineNumbers: 'on',
            scrollBeyondLastLine: false,
            automaticLayout: true,
            tabSize: 2,
            fontFamily: "'Fira Code', 'Cascadia Code', 'JetBrains Mono', Consolas, monospace",
            bracketPairColorization: { enabled: true },
            autoClosingBrackets: 'always',
            autoClosingQuotes: 'always',
            formatOnPaste: true,
            suggestOnTriggerCharacters: true,
            padding: { top: 12, bottom: 12 },
          }}
        />
      </div>

      {/* Editor Bottom Execution Controls */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-slate-900 border-t border-slate-800">
        <div>
          <button
            type="button"
            onClick={onToggleCustomInput}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
              showCustomInput
                ? 'bg-cyan-950/40 text-cyan-300 border-cyan-700/50'
                : 'bg-slate-800/80 text-slate-300 border-slate-700/60 hover:bg-slate-800 hover:text-white'
            }`}
            title="Toggle Custom Input / Stdin"
          >
            <Terminal className="w-3.5 h-3.5" />
            <span>Custom Stdin</span>
          </button>
        </div>

        {/* Execution Actions: Run and Submit */}
        <div className="flex items-center gap-2">
          {/* Run Code Button */}
          <button
            type="button"
            onClick={onRun}
            disabled={isBusy || isCodeEmpty}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 hover:border-slate-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
          >
            <Play className={`w-3.5 h-3.5 text-cyan-400 ${isRunning ? 'animate-spin' : ''}`} />
            <span>{isRunning ? 'Running...' : 'Run Code'}</span>
          </button>

          {/* Submit Solution Button (Arcade Accent) */}
          <button
            type="button"
            onClick={onSubmit}
            disabled={isBusy || isCodeEmpty}
            className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs font-bold bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white shadow-md shadow-emerald-950/40 transition-all disabled:opacity-50 disabled:cursor-not-allowed border border-emerald-500/30"
          >
            <Send className={`w-3.5 h-3.5 ${isSubmitting ? 'animate-spin' : ''}`} />
            <span>{isSubmitting ? 'Submitting...' : 'Submit Solution'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default EditorPanel;