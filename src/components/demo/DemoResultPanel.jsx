import { useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Clock,
  Terminal,
  HardDrive,
  Flag,
  Beaker,
  FlaskConical,
} from 'lucide-react';

/**
 * Isolated Demo Console Output Panel
 * Clearly marks all output as DEMO / SIMULATED and displays test pass/fail counts & logs.
 */
export function DemoConsoleOutput({ result, isRunning, isSubmitting }) {
  const isBusy = isRunning || isSubmitting;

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
          padding: '7px 12px',
          background: '#11151c',
          borderBottom: '1px solid #1e293b',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 8,
        }}
      >
        <div
          style={{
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
          <span>Demo Output</span>
        </div>

        <span
          style={{
            fontFamily: 'var(--font-pixel)',
            fontSize: 7,
            padding: '3px 7px',
            borderRadius: 3,
            background: 'rgba(139, 92, 246, 0.2)',
            border: '1px solid #a78bfa',
            color: '#ddd6fe',
          }}
        >
          DEMO / SIMULATED
        </span>
      </div>

      {/* Console Body */}
      <div
        className="custom-scrollbar"
        style={{
          flex: 1,
          overflowY: 'auto',
          padding: '10px 14px',
          fontFamily: 'Consolas, monospace',
          fontSize: 12,
          lineHeight: 1.55,
          color: '#cbd5e1',
        }}
      >
        {isBusy ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#38bdf8' }}>
            <span className="animate-spin">⏳</span>
            <span>
              {isSubmitting
                ? 'Evaluating demo submission (sample + simulated hidden checks)...'
                : 'Running sample test cases in isolated demo sandbox...'}
            </span>
          </div>
        ) : result ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <div style={{ color: '#a78bfa', fontSize: 11 }}>
              &gt; [{result.evaluationNote}]
            </div>

            {result.testResults && result.testResults.length > 0 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 2, marginTop: 2 }}>
                {result.testResults.map((tc, idx) => (
                  <div
                    key={tc.id || idx}
                    style={{
                      color: tc.passed ? '#4ade80' : '#f87171',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 6,
                    }}
                  >
                    <span>{tc.passed ? '✔' : '✖'}</span>
                    <span>
                      Sample Test {idx + 1}: {tc.passed ? 'Passed' : 'Failed'}
                      {!tc.passed && tc.actualOutput !== undefined
                        ? ` (got ${tc.actualOutput}, expected ${tc.expectedOutput})`
                        : ` (${tc.runtimeMs || 12} ms)`}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {result.mode === 'SUBMIT' && (
              <div style={{ color: '#94a3b8', fontSize: 11, marginTop: 2 }}>
                Aggregate Check Summary: {result.passedCount} passed, {result.failedCount} failed out of{' '}
                {result.totalCount} total checks.
              </div>
            )}

            {result.verdict === 'ACCEPTED' ? (
              <div style={{ color: '#4ade80', fontWeight: 'bold', marginTop: 4 }}>
                ✔ Verdict: ACCEPTED — {result.passedCount}/{result.totalCount} checks passed!
              </div>
            ) : (
              <div style={{ color: '#f87171', fontWeight: 'bold', marginTop: 4 }}>
                ✖ Verdict: {result.verdict.replace(/_/g, ' ')}
                {result.error ? ` — ${result.error}` : ''}
              </div>
            )}

            {result.stdout && (
              <div style={{ marginTop: 6, color: '#cbd5e1', borderTop: '1px dashed #334155', paddingTop: 6 }}>
                <div style={{ color: '#94a3b8', fontSize: 10 }}>Console Trace:</div>
                <pre style={{ margin: 0, whiteSpace: 'pre-wrap' }}>{result.stdout}</pre>
              </div>
            )}
          </div>
        ) : (
          <div style={{ color: '#64748b', fontStyle: 'italic' }}>
            Edit code in the Monaco Editor and click &quot;Run&quot; to test samples or &quot;Submit&quot; for Demo XP.
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * Isolated Demo Test Cases & Verdict Panel (Right Column)
 */
export function DemoTestCasesResultPanel({
  result,
  sampleTestCases = [],
  lastXpSummary = null,
}) {
  const [selectedCase, setSelectedCase] = useState(0);

  const verdict = result?.verdict || null;
  const isAccepted = verdict === 'ACCEPTED';
  const isSyntaxOrRuntime = verdict === 'COMPILATION_ERROR' || verdict === 'RUNTIME_ERROR';

  const activeSample = sampleTestCases[selectedCase];
  const activeResult = result?.testResults?.[selectedCase];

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
      {/* 1. Sample Test Cases Box */}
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
            justifyContent: 'space-between',
            fontFamily: 'var(--font-mono)',
            fontSize: 12,
            fontWeight: 'bold',
            color: '#fbbf24',
          }}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <Beaker className="w-4 h-4 text-amber-400" />
            <span>Sample Tests</span>
          </span>
          <span style={{ fontSize: 10, color: '#94a3b8' }}>
            {sampleTestCases.length} cases
          </span>
        </div>

        {/* Sample Case Selector */}
        <div style={{ padding: '10px 12px', display: 'flex', flexDirection: 'column', gap: 6 }}>
          {sampleTestCases.map((tc, idx) => {
            const isSelected = selectedCase === idx;
            const tcResult = result?.testResults?.[idx];
            const hasPassed = tcResult ? tcResult.passed : null;

            return (
              <button
                key={tc.id || idx}
                type="button"
                onClick={() => setSelectedCase(idx)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '8px 11px',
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
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                ) : hasPassed === false ? (
                  <XCircle className="w-4 h-4 text-rose-400" />
                ) : (
                  <div
                    style={{
                      width: 13,
                      height: 13,
                      borderRadius: '50%',
                      border: '1.5px solid #64748b',
                    }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Selected Test Case Detail */}
        {activeSample && (
          <div
            className="custom-scrollbar"
            style={{
              margin: '0 12px 12px',
              padding: '10px 12px',
              background: '#090c10',
              border: '1px solid #1e293b',
              borderRadius: 5,
              fontSize: 11,
              fontFamily: 'var(--font-mono)',
              color: '#94a3b8',
              overflowY: 'auto',
              flex: 1,
            }}
          >
            <div style={{ color: '#cbd5e1', fontWeight: 'bold', marginBottom: 4 }}>
              Input:{' '}
              <span style={{ color: '#e2e8f0', fontWeight: 'normal', wordBreak: 'break-word' }}>
                {activeSample.input}
              </span>
            </div>
            <div style={{ color: '#cbd5e1', fontWeight: 'bold', marginBottom: 4 }}>
              Expected:{' '}
              <span style={{ color: '#4ade80', fontWeight: 'normal' }}>
                {activeSample.expectedOutput}
              </span>
            </div>
            {activeResult && (
              <div style={{ color: '#cbd5e1', fontWeight: 'bold' }}>
                Actual:{' '}
                <span
                  style={{
                    color: activeResult.passed ? '#4ade80' : '#f87171',
                    fontWeight: 'normal',
                  }}
                >
                  {activeResult.actualOutput}
                </span>
              </div>
            )}
          </div>
        )}
      </div>

      {/* 2. Verdict & Metrics Box */}
      <div
        className="rpg-panel-stone"
        style={{
          padding: '14px 16px',
          background: '#12161f',
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            fontFamily: 'var(--font-mono)',
            fontSize: 12,
            fontWeight: 'bold',
            color: '#fbbf24',
          }}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <Flag className="w-4 h-4 text-amber-400" />
            <span>Verdict</span>
          </span>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 4,
              fontSize: 9,
              color: '#c4b5fd',
              background: 'rgba(139, 92, 246, 0.16)',
              border: '1px solid #7c3aed',
              borderRadius: 4,
              padding: '2px 6px',
            }}
          >
            <FlaskConical className="w-3 h-3" />
            DEMO / SIMULATED
          </span>
        </div>

        {/* Verdict Card */}
        {!verdict ? (
          <div
            style={{
              background: '#090c10',
              border: '1px solid #334155',
              borderRadius: 6,
              padding: '12px',
              textAlign: 'center',
            }}
          >
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, fontWeight: 'bold', color: '#94a3b8' }}>
              Ready to Run
            </div>
            <div style={{ fontSize: 11, color: '#64748b', marginTop: 4 }}>
              Click Run or Submit to see evaluation results.
            </div>
          </div>
        ) : (
          <div
            style={{
              background: isAccepted
                ? 'rgba(34, 197, 94, 0.15)'
                : isSyntaxOrRuntime
                ? 'rgba(245, 158, 11, 0.14)'
                : 'rgba(239, 68, 68, 0.15)',
              border: isAccepted
                ? '2px solid #22c55e'
                : isSyntaxOrRuntime
                ? '2px solid #f59e0b'
                : '2px solid #ef4444',
              borderRadius: 6,
              padding: '10px 12px',
              textAlign: 'center',
            }}
          >
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                fontFamily: 'var(--font-mono)',
                fontSize: 14,
                fontWeight: 'bold',
                color: isAccepted ? '#4ade80' : isSyntaxOrRuntime ? '#fbbf24' : '#f87171',
              }}
            >
              {isAccepted ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              ) : isSyntaxOrRuntime ? (
                <AlertTriangle className="w-5 h-5 text-amber-400" />
              ) : (
                <XCircle className="w-5 h-5 text-rose-400" />
              )}
              <span>{verdict.replace(/_/g, ' ')}</span>
            </div>

            {/* Passed vs Failed counts */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'center',
                gap: 12,
                marginTop: 6,
                fontFamily: 'var(--font-mono)',
                fontSize: 11,
              }}
            >
              <span style={{ color: '#86efac' }}>Passed: {result.passedCount}</span>
              <span style={{ color: '#fca5a5' }}>Failed: {result.failedCount}</span>
            </div>

            {result.mode === 'SUBMIT' && lastXpSummary && (
              <div
                style={{
                  marginTop: 6,
                  fontFamily: 'var(--font-mono)',
                  fontSize: 11,
                  color: lastXpSummary.xpAwarded > 0 ? '#fde047' : '#94a3b8',
                  fontWeight: 'bold',
                }}
              >
                {lastXpSummary.xpAwarded > 0
                  ? `+${lastXpSummary.xpAwarded} Demo XP Awarded!`
                  : lastXpSummary.alreadySolved
                  ? 'Already solved (0 duplicate XP)'
                  : '+0 XP'}
              </div>
            )}
          </div>
        )}

        {/* Illustrative Runtime & Memory Metrics */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingTop: 6,
            borderTop: '1px solid #1e293b',
            fontSize: 10,
            fontFamily: 'var(--font-mono)',
            color: '#94a3b8',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 5 }} title="Illustrative demo timing">
            <Clock className="w-3.5 h-3.5 text-amber-400" />
            <span>
              Time: <strong style={{ color: '#f8fafc' }}>{result ? `${result.runtimeMs} ms` : '--'}</strong>
            </span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 5 }} title="Illustrative demo memory">
            <HardDrive className="w-3.5 h-3.5 text-cyan-400" />
            <span>
              Mem: <strong style={{ color: '#f8fafc' }}>{result ? `${result.memoryMb} MB` : '--'}</strong>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
