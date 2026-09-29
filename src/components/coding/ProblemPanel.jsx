import { useState } from 'react';
import {
  BookOpen,
  History,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Clock,
  Code2,
} from 'lucide-react';

function ProblemPanel({ question, submissions = [], onReloadCode }) {
  const [activeTab, setActiveTab] = useState('description');

  if (!question) {
    return (
      <div className="p-6 text-slate-400 text-sm">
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

  const statusBadges = {
    ACCEPTED: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
    WRONG_ANSWER: 'bg-rose-500/10 text-rose-400 border-rose-500/30',
    COMPILATION_ERROR: 'bg-amber-500/10 text-amber-400 border-amber-500/30',
    RUNTIME_ERROR: 'bg-rose-500/10 text-rose-400 border-rose-500/30',
    TIME_LIMIT: 'bg-amber-500/10 text-amber-400 border-amber-500/30',
    VALIDATION_ERROR: 'bg-rose-500/10 text-rose-400 border-rose-500/30',
  };

  return (
    <div className="flex flex-col h-full bg-slate-900 border-r border-slate-800 text-slate-200">
      {/* Tabs Header */}
      <div className="flex items-center gap-1 border-b border-slate-800 px-3 pt-2 bg-slate-950/40">
        <button
          type="button"
          onClick={() => setActiveTab('description')}
          className={`flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-t-lg transition-colors border-b-2 ${
            activeTab === 'description'
              ? 'bg-slate-900 text-cyan-400 border-cyan-400'
              : 'text-slate-400 border-transparent hover:text-slate-200 hover:bg-slate-900/50'
          }`}
        >
          <BookOpen className="w-3.5 h-3.5" />
          <span>Description</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('submissions')}
          className={`flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-t-lg transition-colors border-b-2 ${
            activeTab === 'submissions'
              ? 'bg-slate-900 text-cyan-400 border-cyan-400'
              : 'text-slate-400 border-transparent hover:text-slate-200 hover:bg-slate-900/50'
          }`}
        >
          <History className="w-3.5 h-3.5" />
          <span>Submissions</span>
          {submissions.length > 0 && (
            <span className="px-1.5 py-0.2 rounded-full bg-slate-800 text-slate-300 text-[10px] font-mono">
              {submissions.length}
            </span>
          )}
        </button>
      </div>

      {/* Tab Contents */}
      <div className="flex-1 overflow-y-auto p-5 space-y-6 text-sm leading-relaxed custom-scrollbar">
        {activeTab === 'description' && (
          <>
            {/* Title Section */}
            <div>
              <h1 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
                <span>{question.title}</span>
              </h1>
              <div className="flex items-center gap-2 mt-2">
                <span className="text-xs px-2 py-0.5 rounded bg-slate-800 text-slate-400 border border-slate-700">
                  {question.topic}
                </span>
                <span className="text-xs text-slate-500">•</span>
                <span className="text-xs text-amber-400 font-semibold font-mono">
                  ★ {question.xp} XP
                </span>
              </div>
            </div>

            {/* Description */}
            <div className="text-slate-300 space-y-3 whitespace-pre-line text-sm">
              {question.description}
            </div>

            {/* Examples */}
            {question.examples && question.examples.length > 0 && (
              <div className="space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Examples
                </h3>
                {question.examples.map((ex, index) => (
                  <div
                    key={index}
                    className="rounded-lg bg-slate-950/70 border border-slate-800/80 p-3.5 space-y-2 text-xs"
                  >
                    <div className="font-semibold text-slate-300">
                      Example {index + 1}:
                    </div>
                    <div className="font-mono text-slate-300 space-y-1">
                      <div>
                        <span className="text-slate-500">Input: </span>
                        <span className="text-cyan-300">{ex.input}</span>
                      </div>
                      <div>
                        <span className="text-slate-500">Output: </span>
                        <span className="text-emerald-300">{ex.output}</span>
                      </div>
                      {ex.explanation && (
                        <div>
                          <span className="text-slate-500">Explanation: </span>
                          <span className="text-slate-400 font-sans">{ex.explanation}</span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Constraints */}
            {question.constraints && question.constraints.length > 0 && (
              <div className="space-y-2.5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Constraints
                </h3>
                <ul className="list-disc list-inside space-y-1 text-xs text-slate-400 font-mono">
                  {question.constraints.map((c, i) => (
                    <li key={i} className="leading-relaxed">
                      <span className="text-slate-300">{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </>
        )}

        {activeTab === 'submissions' && (
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center justify-between">
              <span>Your Submissions ({submissions.length})</span>
            </h3>

            {submissions.length === 0 ? (
              <div className="p-8 text-center text-slate-500 text-xs">
                No submissions yet for this problem. Write your code and click Submit Solution to record an attempt.
              </div>
            ) : (
              <div className="space-y-2">
                {submissions.map((sub) => (
                  <div
                    key={sub.id}
                    className="p-3 rounded-lg bg-slate-950/60 border border-slate-800 hover:border-slate-700 transition-colors flex items-center justify-between"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        {statusIcons[sub.status] || <AlertTriangle className="w-4 h-4 text-slate-400" />}
                        <span
                          className={`text-xs px-2 py-0.5 rounded border font-semibold uppercase font-mono ${
                            statusBadges[sub.status] || 'text-slate-400'
                          }`}
                        >
                          {sub.status.replace(/_/g, ' ')}
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-400 flex items-center gap-3">
                        <span className="uppercase font-mono">{sub.language}</span>
                        {sub.runtime !== undefined && (
                          <span>{sub.runtime} ms</span>
                        )}
                        <span>
                          {new Date(sub.createdAt).toLocaleTimeString([], {
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </span>
                      </div>
                    </div>

                    {onReloadCode && sub.code && (
                      <button
                        type="button"
                        onClick={() => onReloadCode(sub.code, sub.language)}
                        className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 hover:text-white flex items-center gap-1 transition-colors"
                        title="Load this code into editor"
                      >
                        <Code2 className="w-3.5 h-3.5 text-cyan-400" />
                        <span>Load</span>
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default ProblemPanel;