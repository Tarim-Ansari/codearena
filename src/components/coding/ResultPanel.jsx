import { useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Clock,
  Sparkles,
  Terminal,
  Activity,
  Layers,
  Award,
} from 'lucide-react';
import { PixelTreasureChest } from '../common/PixelGraphics';

function ResultPanel({
  runResult,
  submissionResult,
  lastAction,
  isRunning,
  isSubmitting,
  sampleTestCases = [],
  customInput,
  onCustomInputChange,
  showCustomInput,
}) {
  const [selectedCaseIndex, setSelectedCaseIndex] = useState(0);
  const [activeTab, setActiveTab] = useState('testcases');

  const isBusy = isRunning || isSubmitting;

  const verdictStyles = {
    ACCEPTED: {
      bg: 'bg-emerald-950/40 border-emerald-500/40',
      badge: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40',
      icon: <CheckCircle2 className="w-5 h-5 text-emerald-400" />,
      title: 'Accepted',
      desc: 'All test cases passed! Solution approved.',
    },
    WRONG_ANSWER: {
      bg: 'bg-rose-950/40 border-rose-500/40',
      badge: 'bg-rose-500/20 text-rose-400 border-rose-500/40',
      icon: <XCircle className="w-5 h-5 text-rose-400" />,
      title: 'Wrong Answer',
      desc: 'Your output did not match the expected answer for one or more test cases.',
    },
    COMPILATION_ERROR: {
      bg: 'bg-amber-950/40 border-amber-500/40',
      badge: 'bg-amber-500/20 text-amber-400 border-amber-500/40',
      icon: <AlertTriangle className="w-5 h-5 text-amber-400" />,
      title: 'Compilation / Syntax Error',
      desc: 'The code could not be compiled or parsed successfully.',
    },
    RUNTIME_ERROR: {
      bg: 'bg-rose-950/40 border-rose-500/40',
      badge: 'bg-rose-500/20 text-rose-400 border-rose-500/40',
      icon: <AlertTriangle className="w-5 h-5 text-rose-400" />,
      title: 'Runtime Error',
      desc: 'An exception or crash occurred during program execution.',
    },
    TIME_LIMIT: {
      bg: 'bg-amber-950/40 border-amber-500/40',
      badge: 'bg-amber-500/20 text-amber-400 border-amber-500/40',
      icon: <Clock className="w-5 h-5 text-amber-400" />,
      title: 'Time Limit Exceeded',
      desc: 'Your solution exceeded the maximum allowable execution time limit.',
    },
    VALIDATION_ERROR: {
      bg: 'bg-rose-950/40 border-rose-500/40',
      badge: 'bg-rose-500/20 text-rose-400 border-rose-500/40',
      icon: <AlertTriangle className="w-5 h-5 text-rose-400" />,
      title: 'Validation Error',
      desc: 'Input validation failed. Please check your submission.',
    },
    EXECUTION_ERROR: {
      bg: 'bg-rose-950/40 border-rose-500/40',
      badge: 'bg-rose-500/20 text-rose-400 border-rose-500/40',
      icon: <AlertTriangle className="w-5 h-5 text-rose-400" />,
      title: 'Execution Service Error',
      desc: 'An error occurred with the code execution service.',
    },
  };

  const currentResult = lastAction === 'submit' ? submissionResult : runResult;

  return (
    <div className="flex flex-col h-full bg-slate-900 border-t border-slate-800 text-slate-200">
      {/* Console Tab Headers */}
      <div className="flex items-center justify-between px-3 py-1.5 bg-slate-950/60 border-b border-slate-800 text-xs">
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setActiveTab('testcases')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium transition-colors ${
              activeTab === 'testcases'
                ? 'bg-slate-800 text-cyan-400 font-semibold'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Testcases</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('results')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium transition-colors ${
              activeTab === 'results'
                ? 'bg-slate-800 text-cyan-400 font-semibold'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
            }`}
          >
            <Terminal className="w-3.5 h-3.5" />
            <span>Execution Output</span>
            {currentResult && (
              <span
                className={`w-2 h-2 rounded-full ${
                  currentResult.status === 'SUCCESS' || currentResult.status === 'ACCEPTED'
                    ? 'bg-emerald-400'
                    : 'bg-rose-400'
                }`}
              />
            )}
          </button>

          {submissionResult && (
            <button
              type="button"
              onClick={() => setActiveTab('verdict')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium transition-colors ${
                activeTab === 'verdict'
                  ? 'bg-slate-800 text-amber-400 font-semibold'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
              }`}
            >
              <Award className="w-3.5 h-3.5" />
              <span>Verdict</span>
            </button>
          )}
        </div>

        {/* Execution Status indicator */}
        <div className="flex items-center gap-2">
          {isBusy && (
            <div className="flex items-center gap-2 text-cyan-400 font-mono text-[11px]">
              <Activity className="w-3.5 h-3.5 animate-spin" />
              <span>{isSubmitting ? 'Evaluating on Judge0...' : 'Executing code...'}</span>
            </div>
          )}
        </div>
      </div>

      {/* Tab Panels */}
      <div className="flex-1 overflow-y-auto p-4 custom-scrollbar text-xs">
        {/* Tab 1: Testcases Config & Custom Input */}
        {activeTab === 'testcases' && (
          <div className="space-y-4">
            {showCustomInput ? (
              <div className="space-y-2">
                <div className="flex items-center justify-between text-slate-400 font-mono">
                  <span>Custom Stdin (Input arguments separated by newline):</span>
                </div>
                <textarea
                  value={customInput}
                  onChange={(e) => onCustomInputChange(e.target.value)}
                  placeholder="Enter custom input values, e.g. [2,7,11,15]\n9"
                  rows={4}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg p-3 font-mono text-cyan-300 focus:outline-none focus:border-cyan-500 text-xs resize-none"
                />
              </div>
            ) : (
              <div>
                {/* Case selector pills */}
                <div className="flex items-center gap-2 mb-3">
                  {sampleTestCases.map((tc, index) => (
                    <button
                      key={tc.id}
                      type="button"
                      onClick={() => setSelectedCaseIndex(index)}
                      className={`px-3 py-1 rounded-md font-mono text-xs font-medium border transition-colors ${
                        selectedCaseIndex === index
                          ? 'bg-slate-800 border-cyan-500 text-cyan-300'
                          : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      Case {index + 1}
                    </button>
                  ))}
                </div>

                {/* Selected Case details */}
                {sampleTestCases[selectedCaseIndex] && (
                  <div className="space-y-3 font-mono">
                    <div className="p-3 bg-slate-950/70 border border-slate-800 rounded-lg space-y-1">
                      <div className="text-slate-500 text-[11px] font-sans font-semibold">
                        Input
                      </div>
                      <pre className="text-slate-200 whitespace-pre-wrap">
                        {sampleTestCases[selectedCaseIndex].input}
                      </pre>
                    </div>

                    <div className="p-3 bg-slate-950/70 border border-slate-800 rounded-lg space-y-1">
                      <div className="text-slate-500 text-[11px] font-sans font-semibold">
                        Expected Output
                      </div>
                      <pre className="text-emerald-300 whitespace-pre-wrap">
                        {sampleTestCases[selectedCaseIndex].expectedOutput}
                      </pre>
                    </div>

                    {sampleTestCases[selectedCaseIndex].explanation && (
                      <div className="p-3 bg-slate-950/50 border border-slate-800/60 rounded-lg space-y-1">
                        <div className="text-slate-500 text-[11px] font-sans font-semibold">
                          Explanation
                        </div>
                        <div className="text-slate-400 font-sans text-xs">
                          {sampleTestCases[selectedCaseIndex].explanation}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Execution Results / Output */}
        {activeTab === 'results' && (
          <div>
            {!currentResult && !isBusy && (
              <div className="text-center py-8 text-slate-500">
                <Terminal className="w-8 h-8 mx-auto mb-2 text-slate-600" />
                <p>Run your code or submit a solution to inspect execution output and diagnostics.</p>
              </div>
            )}

            {isBusy && (
              <div className="text-center py-8 text-cyan-400 font-mono space-y-2">
                <Activity className="w-8 h-8 mx-auto animate-spin" />
                <p>Executing test cases and computing output...</p>
              </div>
            )}

            {currentResult && !isBusy && (
              <div className="space-y-4 font-mono">
                {/* Status summary banner */}
                <div
                  className={`p-3 rounded-lg border flex items-center justify-between ${
                    currentResult.status === 'SUCCESS' || currentResult.status === 'ACCEPTED'
                      ? 'bg-emerald-950/30 border-emerald-500/30 text-emerald-300'
                      : 'bg-rose-950/30 border-rose-500/30 text-rose-300'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    {currentResult.status === 'SUCCESS' || currentResult.status === 'ACCEPTED' ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <XCircle className="w-4 h-4 text-rose-400" />
                    )}
                    <span className="font-bold text-xs uppercase font-sans">
                      {currentResult.message || currentResult.status}
                    </span>
                  </div>

                  {currentResult.runtime !== undefined && (
                    <div className="text-[11px] text-slate-400 flex items-center gap-1 font-mono">
                      <Clock className="w-3 h-3 text-slate-500" />
                      <span>{currentResult.runtime} ms</span>
                    </div>
                  )}
                </div>

                {/* Error diagnostics if any */}
                {currentResult.error && (
                  <div className="p-3 rounded-lg bg-rose-950/40 border border-rose-500/30 text-rose-300 space-y-1">
                    <div className="font-bold text-xs uppercase flex items-center gap-1.5 text-rose-400">
                      <AlertTriangle className="w-3.5 h-3.5" />
                      <span>Diagnostic Error Log</span>
                    </div>
                    <pre className="text-xs whitespace-pre-wrap text-rose-200">
                      {currentResult.error}
                    </pre>
                  </div>
                )}

                {/* Custom Output if ran with custom input */}
                {currentResult.isCustom && (
                  <div className="space-y-2">
                    <div className="p-3 bg-slate-950 border border-slate-800 rounded-lg">
                      <div className="text-slate-500 text-[11px] font-sans font-semibold mb-1">
                        Program Output
                      </div>
                      <pre className="text-cyan-300 whitespace-pre-wrap">
                        {currentResult.output || 'No output produced.'}
                      </pre>
                    </div>

                    {currentResult.stdout && (
                      <div className="p-3 bg-slate-950 border border-slate-800 rounded-lg">
                        <div className="text-slate-500 text-[11px] font-sans font-semibold mb-1">
                          Standard Output (console.log)
                        </div>
                        <pre className="text-slate-300 whitespace-pre-wrap">
                          {currentResult.stdout}
                        </pre>
                      </div>
                    )}
                  </div>
                )}

                {/* Testcases Breakdown list */}
                {currentResult.testCases && currentResult.testCases.length > 0 && (
                  <div className="space-y-3">
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-400 font-sans">
                      Test Cases ({currentResult.passedCount || 0} / {currentResult.totalCount || currentResult.testCases.length} passed)
                    </div>

                    <div className="space-y-2">
                      {currentResult.testCases.map((tc, idx) => (
                        <div
                          key={tc.id || idx}
                          className={`p-3 rounded-lg border text-xs space-y-2 ${
                            tc.passed
                              ? 'bg-slate-950/60 border-emerald-500/20'
                              : 'bg-rose-950/20 border-rose-500/30'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-semibold text-slate-300 font-sans">
                              Test Case {idx + 1}
                            </span>
                            <span
                              className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                                tc.passed
                                  ? 'bg-emerald-500/20 text-emerald-400'
                                  : 'bg-rose-500/20 text-rose-400'
                              }`}
                            >
                              {tc.passed ? 'Passed' : 'Failed'}
                            </span>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-[11px]">
                            <div>
                              <span className="text-slate-500">Input: </span>
                              <span className="text-slate-300">{tc.input}</span>
                            </div>
                            <div>
                              <span className="text-slate-500">Expected: </span>
                              <span className="text-emerald-300">{tc.expectedOutput}</span>
                            </div>
                            <div>
                              <span className="text-slate-500">Your Output: </span>
                              <span
                                className={tc.passed ? 'text-emerald-300' : 'text-rose-400 font-bold'}
                              >
                                {tc.actualOutput || 'undefined'}
                              </span>
                            </div>
                            {tc.runtime !== undefined && (
                              <div>
                                <span className="text-slate-500">Runtime: </span>
                                <span className="text-slate-400">{tc.runtime} ms</span>
                              </div>
                            )}
                          </div>

                          {tc.stdout && (
                            <div className="text-[11px] pt-1 border-t border-slate-800">
                              <span className="text-slate-500">Logs: </span>
                              <span className="text-slate-400">{tc.stdout}</span>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* Tab 3: Submission Verdict Banner */}
        {activeTab === 'verdict' && submissionResult && (
          <div className="space-y-4">
            {(() => {
              const info = verdictStyles[submissionResult.status] || verdictStyles.VALIDATION_ERROR;
              const isAccepted = submissionResult.status === 'ACCEPTED';

              return (
                <div className={`p-5 rounded-xl border ${info.bg} space-y-4`}>
                  {/* Verdict header */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-slate-900 border border-slate-800">
                        {info.icon}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h2 className="text-lg font-bold tracking-tight text-white">
                            {info.title}
                          </h2>
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-xs font-mono font-semibold uppercase border ${info.badge}`}
                          >
                            {submissionResult.status}
                          </span>
                        </div>
                        <p className="text-xs text-slate-400 mt-0.5">{info.desc}</p>
                      </div>
                    </div>

                    {isAccepted && (
                      <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-amber-500/20 to-yellow-500/20 border border-amber-500/40 text-amber-300 text-sm font-bold animate-bounce">
                        <Sparkles className="w-4 h-4 text-amber-400" />
                        <span>+{submissionResult.details?.xpEarned || 100} XP</span>
                      </div>
                    )}
                  </div>

                  {/* Submission Statistics Grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono text-xs">
                    <div className="p-3 bg-slate-900/80 border border-slate-800 rounded-lg">
                      <div className="text-slate-500 text-[10px] uppercase font-sans">
                        Test Cases
                      </div>
                      <div className="text-base font-bold text-slate-200 mt-1">
                        {submissionResult.details?.passedCount ?? 0} / {submissionResult.details?.totalCount ?? 0}
                      </div>
                    </div>

                    <div className="p-3 bg-slate-900/80 border border-slate-800 rounded-lg">
                      <div className="text-slate-500 text-[10px] uppercase font-sans">
                        Runtime
                      </div>
                      <div className="text-base font-bold text-cyan-300 mt-1">
                        {submissionResult.runtime ?? 0} ms
                      </div>
                    </div>

                    <div className="p-3 bg-slate-900/80 border border-slate-800 rounded-lg">
                      <div className="text-slate-500 text-[10px] uppercase font-sans">
                        Memory
                      </div>
                      <div className="text-base font-bold text-slate-300 mt-1">
                        {submissionResult.details?.memoryMb ?? 14.8} MB
                      </div>
                    </div>

                    <div className="p-3 bg-slate-900/80 border border-slate-800 rounded-lg">
                      <div className="text-slate-500 text-[10px] uppercase font-sans">
                        Language
                      </div>
                      <div className="text-base font-bold text-emerald-400 mt-1 uppercase">
                        {submissionResult.language}
                      </div>
                    </div>
                  </div>

                  {/* Retro Treasure Chest & Glory Banner */}
                  {isAccepted && (
                    <div className="flex flex-col items-center justify-center p-4 bg-[#111a15] border-2 border-emerald-500/40 rounded-xl space-y-2.5 my-2">
                      <div className="text-center font-bold text-xs uppercase text-emerald-400 font-mono tracking-wider">
                        All testcases passed!
                      </div>
                      <div className="flex items-center gap-2 text-amber-300 font-bold font-mono text-xs px-4 py-1.5 bg-black/50 border border-amber-500/50 rounded-full">
                        <span>You earned</span>
                        <span className="text-amber-400">💰 {submissionResult.xpAwarded || submissionResult.details?.xpEarned || 100} XP</span>
                      </div>
                      <div className="pt-1">
                        <PixelTreasureChest size={76} isOpen={true} />
                      </div>
                    </div>
                  )}

                  {/* First failure details if wrong answer */}
                  {submissionResult.details?.firstFailure && (
                    <div className="p-3 bg-slate-900/90 border border-rose-500/30 rounded-lg space-y-2 text-xs font-mono">
                      <div className="font-bold text-rose-400 font-sans flex items-center gap-1.5">
                        <XCircle className="w-3.5 h-3.5" />
                        <span>Failing Test Case</span>
                      </div>
                      {submissionResult.details.firstFailure.input && (
                        <div>
                          <span className="text-slate-500">Input: </span>
                          <span className="text-slate-200">
                            {submissionResult.details.firstFailure.input}
                          </span>
                        </div>
                      )}
                      {submissionResult.details.firstFailure.expectedOutput && (
                        <div>
                          <span className="text-slate-500">Expected: </span>
                          <span className="text-emerald-300">
                            {submissionResult.details.firstFailure.expectedOutput}
                          </span>
                        </div>
                      )}
                      {submissionResult.details.firstFailure.actualOutput && (
                        <div>
                          <span className="text-slate-500">Your Output: </span>
                          <span className="text-rose-400">
                            {submissionResult.details.firstFailure.actualOutput}
                          </span>
                        </div>
                      )}
                      {submissionResult.details.firstFailure.error && (
                        <div>
                          <span className="text-slate-500">Error: </span>
                          <span className="text-rose-300">
                            {submissionResult.details.firstFailure.error}
                          </span>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })()}
          </div>
        )}
      </div>
    </div>
  );
}

export default ResultPanel;