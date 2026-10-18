import { useState, useEffect, useCallback, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

import ArenaHeader from '../../components/coding/ArenaHeader';
import ProblemPanel from '../../components/coding/ProblemPanel';
import EditorPanel from '../../components/coding/EditorPanel';
import ResultPanel from '../../components/coding/ResultPanel';

import {
  getQuestions,
  getQuestion,
  getStudent,
  getStudentStats,
  runCode,
  submitCode,
  getSubmissionsHistory,
} from '../../services/coding/codingService.js';

function CodingArena() {
  const { questionId: routeQuestionId } = useParams();
  const navigate = useNavigate();

  // Student Identity Context (as defined in contracts)
  const currentStudentId = 'STU-2026-042';
  const [student, setStudent] = useState(null);

  // Loading & Error States
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState(null);
  const [retryCount, setRetryCount] = useState(0);

  // Questions catalog
  const [questions, setQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(null);

  // Editor & Language State (kept separate from problem metadata)
  const [language, setLanguage] = useState('javascript');
  const [codeCache, setCodeCache] = useState({}); // { [questionId_lang]: string }

  // Custom Stdin state
  const [showCustomInput, setShowCustomInput] = useState(false);
  const [customInput, setCustomInput] = useState('');

  // Execution & Submission State
  const [isRunning, setIsRunning] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [lastAction, setLastAction] = useState(null); // 'run' | 'submit' | null
  const [runResult, setRunResult] = useState(null);
  const [submissionResult, setSubmissionResult] = useState(null);

  // Submissions History for current problem
  const [submissions, setSubmissions] = useState([]);

  // Toast / notification banner
  const [notification, setNotification] = useState(null);

  const showToast = useCallback((message, type = 'info') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 4000);
  }, []);

  // 1. Initial Load: Fetch questions and student from API
  useEffect(() => {
    let isMounted = true;
    async function loadCatalog() {
      setIsLoading(true);
      setLoadError(null);
      try {
        const [allQuestions, studentData] = await Promise.all([
          getQuestions(),
          getStudentStats(currentStudentId).catch(() => getStudent(currentStudentId)).catch(() => null),
        ]);

        if (!isMounted) return;
        setQuestions(allQuestions);
        if (studentData) setStudent(studentData);

        const targetId = routeQuestionId || allQuestions[0]?.id;
        if (!targetId) {
          throw new Error('No questions found in catalog.');
        }

        const question = await getQuestion(targetId);
        if (!isMounted) return;
        setCurrentQuestion(question);
      } catch (err) {
        if (!isMounted) return;
        console.error('Failed to load Coding Arena data:', err);
        setLoadError(err.message || 'Unable to connect to CodeArena backend');
      } finally {
        if (isMounted) setIsLoading(false);
      }
    }
    loadCatalog();
    return () => {
      isMounted = false;
    };
  }, [routeQuestionId, currentStudentId, retryCount]);

  // 2. Load submission history whenever question changes
  useEffect(() => {
    if (!currentQuestion?.id) return;
    async function loadHistory() {
      const history = await getSubmissionsHistory(currentQuestion.id, currentStudentId);
      setSubmissions(history);
    }
    loadHistory();
  }, [currentQuestion?.id, currentStudentId]);

  // Get current active code from cache or fallback to starter code
  const currentCodeKey = useMemo(() => {
    return `${currentQuestion?.id || 'default'}_${language}`;
  }, [currentQuestion?.id, language]);

  const activeCode = useMemo(() => {
    if (codeCache[currentCodeKey] !== undefined) {
      return codeCache[currentCodeKey];
    }
    return currentQuestion?.starterCode?.[language] || '';
  }, [codeCache, currentCodeKey, currentQuestion, language]);

  const handleCodeChange = (newCode) => {
    setCodeCache((prev) => ({
      ...prev,
      [currentCodeKey]: newCode,
    }));
  };

  const handleResetCode = () => {
    const starter = currentQuestion?.starterCode?.[language] || '';
    setCodeCache((prev) => ({
      ...prev,
      [currentCodeKey]: starter,
    }));
    showToast('Code reset to default starter template.', 'info');
  };

  const handleSelectQuestion = (q) => {
    setCurrentQuestion(q);
    setRunResult(null);
    setSubmissionResult(null);
    setLastAction(null);
    navigate(`/coding/${q.id}`);
  };

  const handleReloadCode = (loadedCode, loadedLang) => {
    if (loadedLang && loadedLang !== language) {
      setLanguage(loadedLang);
    }
    const key = `${currentQuestion?.id || 'default'}_${loadedLang || language}`;
    setCodeCache((prev) => ({
      ...prev,
      [key]: loadedCode,
    }));
    showToast('Loaded past submission code into editor.', 'info');
  };

  // 3. Execution: Run Code against sample testcases or custom stdin
  const handleRun = useCallback(async () => {
    if (!currentQuestion) return;
    if (!activeCode || activeCode.trim().length === 0) {
      showToast('Cannot run empty code. Please write your solution.', 'error');
      return;
    }

    setIsRunning(true);
    setLastAction('run');

    try {
      const result = await runCode({
        questionId: currentQuestion.id,
        language,
        code: activeCode,
        customInput: showCustomInput ? customInput : undefined,
      });

      setRunResult(result);
      if (result.status === 'SUCCESS' || result.verdict === 'SUCCESS') {
        showToast('Sample test cases passed!', 'success');
      } else if (result.status === 'COMPILATION_ERROR') {
        showToast('Compilation/Syntax error detected.', 'error');
      } else if (result.status === 'RUNTIME_ERROR') {
        showToast('Runtime error encountered.', 'error');
      } else if (result.status === 'TIME_LIMIT') {
        showToast('Time limit exceeded.', 'error');
      }
    } catch (err) {
      showToast(err.message || 'Execution failed', 'error');
    } finally {
      setIsRunning(false);
    }
  }, [currentQuestion, activeCode, language, showCustomInput, customInput, showToast]);

  // 4. Submission: Submit solution against all testcases
  const handleSubmit = useCallback(async () => {
    if (!currentQuestion) return;
    if (!activeCode || activeCode.trim().length === 0) {
      showToast('Cannot submit empty code.', 'error');
      return;
    }

    setIsSubmitting(true);
    setLastAction('submit');

    try {
      const submission = await submitCode({
        studentId: currentStudentId,
        questionId: currentQuestion.id,
        language,
        code: activeCode,
      });

      setSubmissionResult(submission);

      // Refresh history
      const updatedHistory = await getSubmissionsHistory(currentQuestion.id, currentStudentId);
      setSubmissions(updatedHistory);

      if (submission.status === 'ACCEPTED' || submission.verdict === 'ACCEPTED') {
        const xpEarned = submission.xpAwarded ?? 100;
        showToast(`🎉 Solution Accepted! +${xpEarned} XP Earned.`, 'success');
        getStudentStats(currentStudentId).then((updated) => {
          if (updated) setStudent(updated);
        });
      } else {
        showToast(`Verdict: ${(submission.status || submission.verdict || 'Evaluation Complete').replace(/_/g, ' ')}`, 'warning');
      }
    } catch (err) {
      showToast(err.message || 'Submission failed', 'error');
    } finally {
      setIsSubmitting(false);
    }
  }, [currentQuestion, activeCode, currentStudentId, language, showToast]);

  // 5. Global Keyboard Shortcuts: Ctrl+Enter (Run), Ctrl+Shift+Enter (Submit)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        if (e.shiftKey) {
          handleSubmit();
        } else {
          handleRun();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleRun, handleSubmit]);

  // Loading Screen
  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center h-screen w-screen bg-slate-950 text-slate-100">
        <div className="flex flex-col items-center gap-4 p-8 rounded-2xl bg-slate-900 border border-slate-800 text-center shadow-2xl">
          <div className="w-10 h-10 border-4 border-cyan-500/20 border-t-cyan-400 rounded-full animate-spin" />
          <div className="space-y-1">
            <h2 className="text-sm font-bold tracking-wider text-slate-200 uppercase">Loading Coding Arena</h2>
            <p className="text-xs text-slate-400">Fetching problem catalog from CodeArena API...</p>
          </div>
        </div>
      </div>
    );
  }

  // Recoverable Error Screen
  if (loadError) {
    return (
      <div className="flex flex-col items-center justify-center h-screen w-screen bg-slate-950 text-slate-100 p-6">
        <div className="max-w-md w-full p-6 rounded-2xl bg-slate-900 border border-rose-500/40 text-center space-y-4 shadow-2xl">
          <div className="w-12 h-12 rounded-full bg-rose-500/10 text-rose-400 mx-auto flex items-center justify-center font-bold text-xl border border-rose-500/30">
            !
          </div>
          <div className="space-y-1">
            <h2 className="text-lg font-bold text-rose-300">Backend Connection Error</h2>
            <p className="text-xs text-slate-400">Could not retrieve questions from the Express server.</p>
          </div>
          <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-left font-mono text-xs text-rose-300 overflow-auto max-h-32">
            {loadError}
          </div>
          <div className="flex items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => setRetryCount((c) => c + 1)}
              className="px-4 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs transition-colors"
            >
              Retry Connection
            </button>
            <button
              type="button"
              onClick={() => navigate('/')}
              className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition-colors"
            >
              Return Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen w-screen overflow-hidden bg-slate-950 text-slate-100 font-sans">
      {/* Top Header Bar */}
      <ArenaHeader
        question={currentQuestion}
        questions={questions}
        onSelectQuestion={handleSelectQuestion}
        studentId={currentStudentId}
        student={student}
      />

      {/* Floating Toast Notification */}
      {notification && (
        <div
          className={`fixed top-14 right-6 z-50 px-4 py-2.5 rounded-lg shadow-xl text-xs font-semibold flex items-center gap-2 border transition-all ${
            notification.type === 'success'
              ? 'bg-emerald-950 border-emerald-500/50 text-emerald-300'
              : notification.type === 'error'
              ? 'bg-rose-950 border-rose-500/50 text-rose-300'
              : notification.type === 'warning'
              ? 'bg-amber-950 border-amber-500/50 text-amber-300'
              : 'bg-slate-900 border-slate-700 text-slate-200'
          }`}
        >
          <span>{notification.message}</span>
        </div>
      )}

      {/* Main Split Layout: Left Problem Panel, Right Editor & Console */}
      <main className="flex-1 grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
        {/* Left Column: Problem Information (5 cols) */}
        <section className="lg:col-span-5 h-full overflow-hidden border-b lg:border-b-0">
          <ProblemPanel
            question={currentQuestion}
            submissions={submissions}
            onReloadCode={handleReloadCode}
          />
        </section>

        {/* Right Column: Code Editor + Console / Results (7 cols) */}
        <section className="lg:col-span-7 h-full flex flex-col overflow-hidden">
          {/* Top Half: Editor */}
          <div className="flex-1 min-h-[320px] overflow-hidden">
            <EditorPanel
              code={activeCode}
              language={language}
              onLanguageChange={setLanguage}
              onCodeChange={handleCodeChange}
              onReset={handleResetCode}
              onRun={handleRun}
              onSubmit={handleSubmit}
              isRunning={isRunning}
              isSubmitting={isSubmitting}
              showCustomInput={showCustomInput}
              onToggleCustomInput={() => setShowCustomInput(!showCustomInput)}
            />
          </div>

          {/* Bottom Half: Console / Testcases / Results */}
          <div className="h-64 sm:h-72 overflow-hidden">
            <ResultPanel
              runResult={runResult}
              submissionResult={submissionResult}
              lastAction={lastAction}
              isRunning={isRunning}
              isSubmitting={isSubmitting}
              sampleTestCases={currentQuestion?.sampleTestCases || []}
              customInput={customInput}
              onCustomInputChange={setCustomInput}
              showCustomInput={showCustomInput}
            />
          </div>
        </section>
      </main>
    </div>
  );
}

export default CodingArena;