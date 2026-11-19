import { useState } from 'react';
import Editor from '@monaco-editor/react';
import {
  RotateCcw,
  Copy,
  Check,
  Code,
  Terminal,
  ZoomIn,
  ZoomOut,
  Keyboard,
  Play,
  Send,
} from 'lucide-react'

const SUPPORTED_LANGUAGES = [
  { id: 'python', label: 'Python 3' },
  { id: 'javascript', label: 'JavaScript (Node.js)' },
  { id: 'cpp', label: 'C++ (GCC)' },
  { id: 'java', label: 'Java (OpenJDK)' },
];

function EditorPanel({
  code,
  language = 'python',
  onLanguageChange,
  onCodeChange,
  onReset,
  onRun,
  onSubmit,
  isRunning = false,
  isSubmitting = false,
  showCustomInput = false,
  onToggleCustomInput,
}) {
  const [copied, setCopied] = useState(false);
  const [fontSize, setFontSize] = useState(13);

  const handleCopyCode = async () => {
    if (!code) return;
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard write failures
    }
  };

  const handleZoomIn = () => {
    setFontSize((prev) => Math.min(prev + 1, 20));
  };

  const handleZoomOut = () => {
    setFontSize((prev) => Math.max(prev - 1, 10));
  };

  const isBusy = isRunning || isSubmitting;
  const isCodeEmpty = !code || code.trim().length === 0;

  return (
    <div
      className="rpg-panel-stone"
      style={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        background: '#0d1117',
      }}
    >
      {/* Top Toolbar: </> Code Tab + Language Selector + Editor Controls */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '8px 12px',
          background: '#131720',
          borderBottom: '2px solid #2d3748',
          userSelect: 'none',
        }}
      >
        {/* Left: Code Tab */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 5,
              padding: '4px 10px',
              background: '#090c10',
              border: '1px solid #3b82f6',
              borderRadius: 4,
              color: '#93c5fd',
              fontFamily: 'var(--font-pixel)',
              fontSize: 9,
            }}
          >
            <Code className="w-3.5 h-3.5 text-cyan-400" />
            <span>Code</span>
          </div>
        </div>

        {/* Right: Language Selector & Zoom */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {/* Language Selector Dropdown */}
          <select
            value={language}
            onChange={(e) => onLanguageChange(e.target.value)}
            disabled={isBusy}
            className="rpg-select"
            style={{ fontSize: 9, padding: '5px 10px' }}
          >
            {SUPPORTED_LANGUAGES.map((lang) => (
              <option key={lang.id} value={lang.id}>
                {lang.label}
              </option>
            ))}
          </select>

          {/* Shortcuts Info */}
          <span
            style={{
              padding: 5,
              color: '#64748b',
              display: 'inline-flex',
              alignItems: 'center',
            }}
            title="Keyboard Shortcuts: Ctrl+Enter (Run), Ctrl+Shift+Enter (Submit)"
          >
            <Keyboard className="w-3.5 h-3.5" />
          </span>

          {/* Copy Button */}
          <button
            type="button"
            onClick={handleCopyCode}
            style={{
              padding: 5,
              background: 'transparent',
              border: 'none',
              color: copied ? '#4ade80' : '#94a3b8',
              cursor: 'pointer',
            }}
            title="Copy Code"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
          </button>

          {/* Zoom Out */}
          <button
            type="button"
            onClick={handleZoomOut}
            disabled={fontSize <= 10}
            style={{
              padding: 5,
              background: 'transparent',
              border: 'none',
              color: '#94a3b8',
              cursor: 'pointer',
            }}
            title="Decrease Font Size"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>

          {/* Zoom In */}
          <button
            type="button"
            onClick={handleZoomIn}
            disabled={fontSize >= 20}
            style={{
              padding: 5,
              background: 'transparent',
              border: 'none',
              color: '#94a3b8',
              cursor: 'pointer',
            }}
            title="Increase Font Size"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Center: Monaco Editor Container */}
      <div style={{ flex: 1, minHeight: 0, position: 'relative' }}>
        <Editor
          height="100%"
          language={language === 'python' ? 'python' : language === 'cpp' ? 'cpp' : language === 'java' ? 'java' : 'javascript'}
          value={code}
          onChange={onCodeChange}
          theme="vs-dark"
          options={{
            fontSize,
            fontFamily: 'Consolas, "Fira Code", monospace',
            minimap: { enabled: false },
            lineNumbers: 'on',
            scrollBeyondLastLine: false,
            automaticLayout: true,
            tabSize: 4,
            bracketPairColorization: { enabled: true },
            wordWrap: 'on',
            readOnly: isBusy,
            renderLineHighlight: 'all',
          }}
        />
      </div>

      {/* Bottom Execution Action Bar (Reset, Run, Submit) */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '10px 14px',
          background: '#131720',
          borderTop: '2px solid #2d3748',
        }}
      >
        {/* Left: Reset & Stdin */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <button
            type="button"
            onClick={onReset}
            disabled={isBusy}
            className="btn-arcade btn-arcade-brown"
            style={{ fontSize: 9, padding: '7px 12px' }}
            title="Reset code to original starter template"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset</span>
          </button>

          <button
            type="button"
            onClick={onToggleCustomInput}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 4,
              fontFamily: 'var(--font-mono)',
              fontSize: 10,
              background: showCustomInput ? '#1e293b' : 'transparent',
              border: '1px solid #334155',
              borderRadius: 4,
              color: showCustomInput ? '#38bdf8' : '#94a3b8',
              padding: '6px 10px',
              cursor: 'pointer',
            }}
          >
            <Terminal className="w-3 h-3" />
            <span>Stdin</span>
          </button>
        </div>

        {/* Right: RUN & SUBMIT Buttons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          {/* Run Code Button (Green Chunky Arcade) */}
          <button
            type="button"
            onClick={onRun}
            disabled={isBusy || isCodeEmpty}
            className="btn-arcade btn-arcade-green"
            style={{ fontSize: 10, padding: '8px 18px' }}
            title="Run on sample test cases"
          >
            <Play className={`w-3.5 h-3.5 fill-white ${isRunning ? 'animate-spin' : ''}`} />
            <span>{isRunning ? 'RUNNING...' : 'Run'}</span>
          </button>

          {/* Submit Solution Button (Gold Chunky Arcade) */}
          <button
            type="button"
            onClick={onSubmit}
            disabled={isBusy || isCodeEmpty}
            className="btn-arcade btn-arcade-gold"
            style={{ fontSize: 10, padding: '8px 18px' }}
            title="Submit solution for judging"
          >
            <Send className={`w-3.5 h-3.5 ${isSubmitting ? 'animate-spin' : ''}`} />
            <span>{isSubmitting ? 'SUBMITTING...' : 'Submit'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default EditorPanel;
