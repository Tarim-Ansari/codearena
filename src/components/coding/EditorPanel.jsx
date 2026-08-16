import Editor from '@monaco-editor/react';

function EditorPanel({ code, onCodeChange, onReset }) {
  return (
    <section>
      <div>
        <h2>Code Editor</h2>

        <button type="button" onClick={onReset}>
          Reset
        </button>
      </div>

      <Editor
        height="500px"
        defaultLanguage="javascript"
        value={code}
        onChange={(value) => onCodeChange(value ?? '')}
        theme="vs-dark"
        options={{
          minimap: { enabled: false },
          fontSize: 14,
          automaticLayout: true,
        }}
      />
    </section>
  );
}

export default EditorPanel;