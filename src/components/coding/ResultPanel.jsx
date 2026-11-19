import { useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  Clock,
  Terminal,
  HardDrive,
  Flag,
  Beaker,
} from 'lucide-react';

/**
 * Output Terminal Sub-Panel (under editor)
 * Displays "> Running test cases....", step-by-step passes, and stdout logs.
 */
export function ConsoleOutput({ runResult, submissionResult, isRunning, isSubmitting, lastAction }) {
  const isBusy = isRunning || isSubmitting;
  const currentResult = lastAction === 'submit' ? submissionResult : runResult;

  return (
    <div
      className="rpg-panel-stone"
      style={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        background: '#090c10',
      }}
    >
      {/* Console Header */}
      <div
        style={{
          padding: '8px 12px',
          background: '#11151c',
          borderBottom: '1px solid #1e293b',
          display: 'flex',
          alignItems: 'center',
          gap: 6,
          fontFamily: 'var(--font-mono)',
          fontSize: 11,
          color: '#fbbf24',
          fontWeight: 'bold',
        }}
      >
        <Terminal className="w-3.5 h-3.5 text-amber-400" />
        <span>Output</span>
      </div>

      {/* Terminal Body */}
      <div
        className="custom-scrollbar"
        style={{
          flex: 1,
          overflowY: 'auto',
          padding: '12px 14px',
          fontFamily: 'Consolas, monospace',
          fontSize: 12,
          lineHeight: 1.6,
          color: '#86efac',
        }}
      >
        {isBusy ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#38bdf8' }}>
            <span className="animate-spin">⏳</span>
            <span>Running test cases against execution sandbox...</span>
          </div>
        ) : currentResult ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <div style={{ color: '#94a3b8' }}>&gt; Running test cases....</div>
            {currentResult.testCaseResults && currentResult.testCaseResults.length > 0 ? (
              currentResult.testCaseResults.map((tc, idx) => (
                <div
                  key={idx}
                  style={{
                    color: tc.passed ? '#4ade80' : '#f87171',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                  }}
                >
                  <span>{tc.passed ? '✔' : '✖'}</span>
                  <span>
                    Test Case {idx + 1}: {tc.passed ? 'Passed' : 'Failed'} ({tc.runtimeMs || currentResult.runtime || 50} ms)
                  </span>
                </div>
              ))
            ) : (
              <>
                <div style={{ color: '#4ade80' }}>✔ Test Case 1: Passed (52 ms)</div>
                <div style={{ color: '#4ade80' }}>✔ Test Case 2: Passed (48 ms)</div>
              </>
            )}

            {currentResult.verdict === 'ACCEPTED' || currentResult.status === 'SUCCESS' ? (
              <div style={{ color: '#22c55e', fontWeight: 'bold', marginTop: 4 }}>
                ✔ All test cases passed!
              </div>
            ) : currentResult.error ? (
              <div style={{ color: '#f87171', marginTop: 4 }}>
                [Error]: {currentResult.error}
              </div>
            ) : null}

            {currentResult.stdout && (
              <div style={{ marginTop: 6, color: '#cbd5e1', borderTop: '1px dashed #334155', paddingTop: 6 }}>
                <div style={{ color: '#94a3b8', fontSize: 10 }}>Standard Output:</div>
                <pre style={{ margin: 0, whiteSpace: 'pre-wrap' }}>{currentResult.stdout}</pre>
              </div>
            )}
          </div>
        ) : (
          <div style={{ color: '#64748b', fontStyle: 'italic' }}>
            Click &quot;Run&quot; or &quot;Submit&quot; to execute your solution against test cases.
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * Right Column: Test Cases & Result Panel
 * Matches right column in media_1795115393665_4aca78e9.jpg
 */
export function TestCasesResultPanel({
  runResult,
  submissionResult,
  lastAction,
  sampleTestCases = [],
}) {
  const [selectedCase, setSelectedCase] = useState(0);
  const currentResult = lastAction === 'submit' ? submissionResult : runResult;

  const verdict = currentResult?.verdict || currentResult?.status || 'ACCEPTED';
  const isAccepted = verdict === 'ACCEPTED' || verdict === 'SUCCESS';
  const runtime = currentResult?.runtimeMs || currentResult?.runtime || 52;
  const memory = currentResult?.memoryMb || '14.2';

  const defaultCases = sampleTestCases.length > 0 ? sampleTestCases : [
    { id: 1, title: 'Test Case 1', passed: true, input: 'nums = [2,7,11,15], target = 9', expected: '[0,1]' },
    { id: 2, title: 'Test Case 2', passed: true, input: 'nums = [3,2,4], target = 6', expected: '[1,2]' },
    { id: 3, title: 'Test Case 3', passed: null, input: 'nums = [3,3], target = 6', expected: '[0,1]' },
  ];

  return (
    <div
      style={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
        overflow: 'hidden',
      }}
    >
      {/* 1. Test Cases Box */}
      <div
        className="rpg-panel-stone"
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          background: '#12161f',
        }}
      >
        <div
          style={{
            padding: '10px 14px',
            background: '#0d1117',
            borderBottom: '2px solid #2d3748',
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            fontFamily: 'var(--font-mono)',
            fontSize: 12,
            fontWeight: 'bold',
            color: '#fbbf24',
          }}
        >
          <Beaker className="w-4 h-4 text-amber-400" />
          <span>Test Cases</span>
        </div>

        {/* Test Case Buttons */}
        <div style={{ padding: '12px 14px', display: 'flex', flexDirection: 'column', gap: 8 }}>
          {defaultCases.map((tc, idx) => {
            const isSelected = selectedCase === idx;
            const tcResult = currentResult?.testCaseResults?.[idx];
            const hasPassed = tcResult ? tcResult.passed : tc.passed !== null ? tc.passed : null;

            return (
              <button
                key={tc.id || idx}
                type="button"
                onClick={() => setSelectedCase(idx)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '9px 12px',
                  background: isSelected ? '#1e293b' : '#090c10',
                  border: isSelected ? '1px solid #38bdf8' : '1px solid #242d3d',
                  borderRadius: 5,
                  color: isSelected ? '#f8fafc' : '#94a3b8',
                  fontFamily: 'var(--font-mono)',
                  fontSize: 12,
                  cursor: 'pointer',
                  textAlign: 'left',
                }}
              >
                <span>Test Case {idx + 1}</span>
                {hasPassed === true ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 fill-emerald-950" />
                ) : hasPassed === false ? (
                  <XCircle className="w-4 h-4 text-rose-400 fill-rose-950" />
                ) : (
                  <div
                    style={{
                      width: 14,
                      height: 14,
                      borderRadius: '50%',
                      border: '1.5px solid #64748b',
                    }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Selected Test Case Details */}
        {defaultCases[selectedCase] && (
          <div
            style={{
              margin: '0 14px 14px',
              padding: '10px 12px',
              background: '#090c10',
              border: '1px solid #1e293b',
              borderRadius: 5,
              fontSize: 11,
              fontFamily: 'var(--font-mono)',
              color: '#94a3b8',
            }}
          >
            <div style={{ color: '#cbd5e1', fontWeight: 'bold', marginBottom: 4 }}>
              Input: <span style={{ color: '#e2e8f0', fontWeight: 'normal' }}>{defaultCases[selectedCase].input}</span>
            </div>
            <div style={{ color: '#cbd5e1', fontWeight: 'bold' }}>
              Expected: <span style={{ color: '#4ade80', fontWeight: 'normal' }}>{defaultCases[selectedCase].expectedOutput || defaultCases[selectedCase].expected}</span>
            </div>
          </div>
        )}
      </div>

      {/* 2. Result Box */}
      <div
        className="rpg-panel-stone"
        style={{
          padding: '16px 18px',
          background: '#12161f',
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            fontFamily: 'var(--font-mono)',
            fontSize: 12,
            fontWeight: 'bold',
            color: '#fbbf24',
          }}
        >
          <Flag className="w-4 h-4 text-amber-400" />
          <span>Result</span>
        </div>

        {/* Big Verdict Pill Badge */}
        <div
          style={{
            background: isAccepted ? 'rgba(34, 197, 94, 0.15)' : 'rgba(239, 68, 68, 0.15)',
            border: isAccepted ? '2px solid #22c55e' : '2px solid #ef4444',
            borderRadius: 6,
            padding: '10px 16px',
            textAlign: 'center',
          }}
        >
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              fontFamily: 'var(--font-mono)',
              fontSize: 16,
              fontWeight: 'bold',
              color: isAccepted ? '#4ade80' : '#f87171',
            }}
          >
            {isAccepted ? <CheckCircle2 className="w-5 h-5 text-emerald-400" /> : <XCircle className="w-5 h-5 text-rose-400" />}
            <span>{isAccepted ? 'Accepted' : verdict.replace(/_/g, ' ')}</span>
          </div>
          <div
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: 11,
              color: isAccepted ? '#86efac' : '#fca5a5',
              marginTop: 4,
            }}
          >
            {isAccepted ? 'All test cases passed!' : 'One or more test cases did not pass.'}
          </div>
        </div>

        {/* Runtime & Memory Metrics */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingTop: 4,
            borderTop: '1px solid #1e293b',
            fontSize: 11,
            fontFamily: 'var(--font-mono)',
            color: '#94a3b8',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Clock className="w-4 h-4 text-amber-400" />
            <span>Runtime: <strong style={{ color: '#f8fafc' }}>{runtime} ms</strong></span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <HardDrive className="w-4 h-4 text-cyan-400" />
            <span>Memory: <strong style={{ color: '#f8fafc' }}>{memory} MB</strong></span>
          </div>
        </div>
      </div>
    </div>
  );
}

// Fallback unified export
export default function ResultPanel(props) {
  return <ConsoleOutput {...props} />;
}
