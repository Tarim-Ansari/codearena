import { useState } from 'react';
import {
  Scroll,
  History,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Clock,
  Code2,
  Star,
} from 'lucide-react';

function ProblemPanel({
  question,
  submissions = [],
  onReloadCode,
  showSampleTestCases = false,
}) {
  const [activeTab, setActiveTab] = useState('description');

  if (!question) {
    return (
      <div className="rpg-panel-gold" style={{ height: '100%', padding: 20, color: '#94a3b8' }}>
        Select a problem to view details.
      </div>
    );
  }

  const statusIcons = {
    ACCEPTED: <CheckCircle2 className="w-4 h-4 text-emerald-400" />,
    WRONG_ANSWER: <XCircle className="w-4 h-4 text-rose-400" />,
    COMPILATION_ERROR: <AlertTriangle className="w-4 h-4 text-amber-400" />,
    RUNTIME_ERROR: <AlertTriangle className="w-4 h-4 text-rose-400" />,
    TIME_LIMIT: <Clock className="w-4 h-4 text-amber-400" />,
    VALIDATION_ERROR: <AlertTriangle className="w-4 h-4 text-rose-400" />,
  };

  return (
    <div
      className="rpg-panel-gold"
      style={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        background: '#12161f',
      }}
    >
      {/* Header with Title, Difficulty, and XP */}
      <div
        style={{
          padding: '12px 16px',
          borderBottom: '2px solid #2d3748',
          background: '#0d1117',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 10,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div
            style={{
              padding: 5,
              background: '#78350f',
              border: '1px solid #f59e0b',
              borderRadius: 4,
              color: '#fef08a',
            }}
          >
            <Scroll className="w-4 h-4" />
          </div>
          <h2
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 16,
              fontWeight: 'bold',
              color: '#f8fafc',
              margin: 0,
            }}
          >
            {question.title}
          </h2>
          <span
            className={
              question.difficulty === 'EASY'
                ? 'badge-diff-easy'
                : question.difficulty === 'MEDIUM'
                ? 'badge-diff-medium'
                : 'badge-diff-hard'
            }
          >
            {question.difficulty === 'EASY' ? 'Easy' : question.difficulty === 'MEDIUM' ? 'Medium' : 'Hard'}
          </span>
          <span
            style={{
              fontFamily: 'var(--font-pixel)',
              fontSize: 8,
              color: '#fbbf24',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 3,
            }}
          >
            <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
            +{question.xp} XP
          </span>
        </div>

        {/* Submissions Switch Button */}
        <button
          type="button"
          onClick={() => setActiveTab(activeTab === 'description' ? 'submissions' : 'description')}
          style={{
            background: 'transparent',
            border: 'none',
            color: activeTab === 'submissions' ? '#fbbf24' : '#94a3b8',
            fontFamily: 'var(--font-mono)',
            fontSize: 11,
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            gap: 4,
          }}
        >
          <History className="w-3.5 h-3.5" />
          <span>{activeTab === 'description' ? 'History' : 'Problem'}</span>
        </button>
      </div>

      {/* Panel Scrollable Content */}
      <div
        className="custom-scrollbar"
        style={{
          flex: 1,
          overflowY: 'auto',
          padding: '16px',
          fontSize: 13,
          lineHeight: 1.6,
          color: '#cbd5e1',
        }}
      >
        {activeTab === 'description' ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {/* Description Text */}
            <div style={{ whiteSpace: 'pre-line', color: '#e2e8f0', fontFamily: 'var(--font-body)' }}>
              {question.description}
            </div>

            {/* Optional Input / Output Format (displayed when provided) */}
            {(question.inputFormat || question.outputFormat) && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {question.inputFormat && (
                  <div
                    style={{
                      background: '#0a0d12',
                      border: '1px solid #242d3d',
                      borderRadius: 6,
                      padding: '10px 14px',
                    }}
                  >
                    <div
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: 11,
                        fontWeight: 'bold',
                        color: '#38bdf8',
                        marginBottom: 4,
                      }}
                    >
                      Input Format
                    </div>
                    <div style={{ whiteSpace: 'pre-line', fontSize: 12, color: '#cbd5e1', fontFamily: 'var(--font-body)' }}>
                      {question.inputFormat}
                    </div>
                  </div>
                )}
                {question.outputFormat && (
                  <div
                    style={{
                      background: '#0a0d12',
                      border: '1px solid #242d3d',
                      borderRadius: 6,
                      padding: '10px 14px',
                    }}
                  >
                    <div
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: 11,
                        fontWeight: 'bold',
                        color: '#4ade80',
                        marginBottom: 4,
                      }}
                    >
                      Output Format
                    </div>
                    <div style={{ whiteSpace: 'pre-line', fontSize: 12, color: '#cbd5e1', fontFamily: 'var(--font-body)' }}>
                      {question.outputFormat}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Examples */}
            {question.examples && question.examples.length > 0 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {question.examples.map((ex, idx) => (
                  <div
                    key={idx}
                    style={{
                      background: '#0a0d12',
                      border: '1px solid #242d3d',
                      borderRadius: 6,
                      padding: '10px 14px',
                    }}
                  >
                    <div
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: 12,
                        fontWeight: 'bold',
                        color: '#fbbf24',
                        marginBottom: 6,
                      }}
                    >
                      Example {idx + 1}:
                    </div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: '#94a3b8' }}>
                      <span style={{ color: '#f8fafc', fontWeight: 'bold' }}>Input: </span>
                      {ex.input}
                    </div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: '#94a3b8', marginTop: 2 }}>
                      <span style={{ color: '#f8fafc', fontWeight: 'bold' }}>Output: </span>
                      {ex.output}
                    </div>
                    {ex.explanation && (
                      <div
                        style={{
                          fontFamily: 'var(--font-body)',
                          fontSize: 11,
                          color: '#64748b',
                          marginTop: 4,
                          fontStyle: 'italic',
                        }}
                      >
                        Explanation: {ex.explanation}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* Constraints */}
            {question.constraints && question.constraints.length > 0 && (
              <div style={{ marginTop: 4 }}>
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 12,
                    fontWeight: 'bold',
                    color: '#fbbf24',
                    marginBottom: 8,
                  }}
                >
                  Constraints:
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {question.constraints.map((c, idx) => (
                    <div
                      key={idx}
                      style={{
                        display: 'flex',
                        alignItems: 'baseline',
                        gap: 8,
                        fontFamily: 'var(--font-mono)',
                        fontSize: 12,
                        color: '#94a3b8',
                      }}
                    >
                      <span style={{ color: '#f59e0b', fontSize: 10 }}>■</span>
                      <span>{c}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Optional Sample Test Cases (explicitly enabled in Demo Mode) */}
            {showSampleTestCases && question.sampleTestCases && question.sampleTestCases.length > 0 && (
              <div style={{ marginTop: 4 }}>
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 12,
                    fontWeight: 'bold',
                    color: '#fbbf24',
                    marginBottom: 8,
                  }}
                >
                  Sample Test Cases:
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {question.sampleTestCases.map((tc, idx) => (
                    <div
                      key={tc.id || idx}
                      style={{
                        background: '#090c10',
                        border: '1px solid #1e293b',
                        borderRadius: 6,
                        padding: '8px 12px',
                        fontFamily: 'var(--font-mono)',
                        fontSize: 11,
                      }}
                    >
                      <div style={{ color: '#94a3b8', fontWeight: 'bold', marginBottom: 3 }}>
                        Sample #{idx + 1}
                      </div>
                      <div style={{ color: '#e2e8f0' }}>
                        <span style={{ color: '#64748b' }}>Input: </span>
                        {tc.input}
                      </div>
                      <div style={{ color: '#4ade80', marginTop: 2 }}>
                        <span style={{ color: '#64748b' }}>Expected: </span>
                        {tc.expectedOutput}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          /* Submissions History Tab */
          <div>
            <div
              style={{
                fontFamily: 'var(--font-pixel)',
                fontSize: 9,
                color: '#fbbf24',
                marginBottom: 12,
              }}
            >
              PAST SUBMISSIONS
            </div>

            {submissions.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '30px 10px', color: '#64748b', fontStyle: 'italic' }}>
                No submissions recorded yet for this problem.
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {submissions.map((sub, i) => {
                  const verdict = sub.verdict || sub.status || 'EVALUATED';
                  const isAcc = verdict === 'ACCEPTED';

                  return (
                    <div
                      key={sub.id || i}
                      style={{
                        background: '#090c10',
                        border: isAcc ? '1px solid #16a34a' : '1px solid #334155',
                        borderRadius: 5,
                        padding: '10px 12px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        {statusIcons[verdict] || <Code2 className="w-4 h-4 text-slate-400" />}
                        <div>
                          <div
                            style={{
                              fontFamily: 'var(--font-mono)',
                              fontSize: 12,
                              fontWeight: 'bold',
                              color: isAcc ? '#4ade80' : '#f87171',
                            }}
                          >
                            {verdict.replace(/_/g, ' ')}
                          </div>
                          <div style={{ fontSize: 10, color: '#64748b', fontFamily: 'var(--font-mono)' }}>
                            {sub.language} • {sub.runtimeMs || sub.runtime || 0} ms • {sub.createdAt ? new Date(sub.createdAt).toLocaleTimeString() : 'Recent'}
                          </div>
                        </div>
                      </div>

                      {sub.sourceCode && (
                        <button
                          type="button"
                          onClick={() => onReloadCode && onReloadCode(sub.sourceCode, sub.language)}
                          className="btn-arcade btn-arcade-brown"
                          style={{ fontSize: 8, padding: '4px 8px' }}
                        >
                          Load Code
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default ProblemPanel;
