import { useState, useEffect, useCallback, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import ArcadeLayout from '../../layouts/ArcadeLayout';
import ProblemPanel from '../../components/coding/ProblemPanel';
import EditorPanel from '../../components/coding/EditorPanel';
import { ConsoleOutput, TestCasesResultPanel } from '../../components/coding/ResultPanel';
import { useStudent } from '../../context/StudentContext';
import {
  getQuestions,
  getQuestion,
  runCode,
  submitCode,
  getSubmissionsHistory,
} from '../../services/coding/codingService.js';
import { ArrowLeft } from 'lucide-react';
import '../../styles/arcade.css';

export default function CodingArena() {
  const { questionId: routeQuestionId } = useParams();
  const { student, awardXp } = useStudent();

  // Loading & Error States
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState(null);
  const [retryCount, setRetryCount] = useState(0);

  // Current Question
  const [currentQuestion, setCurrentQuestion] = useState(null);

  // Editor & Language State
  const [language, setLanguage] = useState('python');
  const [codeCache, setCodeCache] = useState({});

  // Custom Stdin state
  const [showCustomInput, setShowCustomInput] = useState(false);
  const [customInput] = useState('');

  // Execution & Submission State
  const [isRunning, setIsRunning] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [lastAction, setLastAction] = useState(null);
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

  // 1. Initial Load: Fetch questions from API
  useEffect(() => {
    let isMounted = true;
    async function loadCatalog() {
      setIsLoading(true);
      setLoadError(null);
      try {
        const allQuestions = await getQuestions();
        if (!isMounted) return;

        const targetId = routeQuestionId || allQuestions[0]?.id || 'two-sum';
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
  }, [routeQuestionId, retryCount]);

  // 2. Load submission history whenever question changes
  useEffect(() => {
    if (!currentQuestion?.id) return;
    async function loadHistory() {
      const history = await getSubmissionsHistory(currentQuestion.id, student.id);
      setSubmissions(history);
    }
    loadHistory();
  }, [currentQuestion?.id, student.id]);

  // Active code management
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

  // Execution: Run Code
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
      } else {
        showToast(`Result: ${result.status || result.verdict}`, 'warning');
      }
    } catch (err) {
      showToast(err.message || 'Execution failed', 'error');
    } finally {
      setIsRunning(false);
    }
  }, [currentQuestion, activeCode, language, showCustomInput, customInput, showToast]);

  // Submission: Submit Code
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
        studentId: student.id,
        questionId: currentQuestion.id,
        language,
        code: activeCode,
      });

      setSubmissionResult(submission);

      // Refresh history
      const updatedHistory = await getSubmissionsHistory(currentQuestion.id, student.id);
      setSubmissions(updatedHistory);

      if (submission.status === 'ACCEPTED' || submission.verdict === 'ACCEPTED') {
        const xpEarned = currentQuestion.xp || 50;
        awardXp(xpEarned, currentQuestion.id);
        showToast(`🎉 Solution Accepted! +${xpEarned} XP Earned.`, 'success');
      } else {
        showToast(`Verdict: ${(submission.status || submission.verdict || 'Evaluation Complete').replace(/_/g, ' ')}`, 'warning');
      }
    } catch (err) {
      showToast(err.message || 'Submission failed', 'error');
    } finally {
      setIsSubmitting(false);
    }
  }, [currentQuestion, activeCode, student.id, language, awardXp, showToast]);

  // Breadcrumb in top bar: [ ← Arena / Arrays ]
  const breadcrumbNav = (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <Link
        to="/arena"
        className="btn-arcade btn-arcade-brown"
        style={{ fontSize: 9, padding: '7px 14px' }}
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Arena / {currentQuestion?.topic || 'Arrays'}</span>
      </Link>
    </div>
  );

  if (isLoading) {
    return (
      <ArcadeLayout customBreadcrumb={breadcrumbNav}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '80vh' }}>
          <div className="rpg-panel-gold" style={{ padding: '24px 36px', textAlign: 'center' }}>
            <div style={{ fontSize: 24, marginBottom: 12 }}>⏳</div>
            <div style={{ fontFamily: 'var(--font-pixel)', fontSize: 11, color: '#fbbf24' }}>
              LOADING CODING ARENA...
            </div>
          </div>
        </div>
      </ArcadeLayout>
    );
  }

  if (loadError) {
    return (
      <ArcadeLayout customBreadcrumb={breadcrumbNav}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '80vh', padding: 20 }}>
          <div className="rpg-panel-gold" style={{ padding: 24, maxWidth: 440, textAlign: 'center' }}>
            <h3 style={{ fontFamily: 'var(--font-pixel)', fontSize: 12, color: '#f87171', marginBottom: 10 }}>
              Connection Error
            </h3>
            <p style={{ fontSize: 12, color: '#94a3b8', marginBottom: 16 }}>{loadError}</p>
            <button
              type="button"
              onClick={() => setRetryCount((c) => c + 1)}
              className="btn-arcade btn-arcade-green"
              style={{ fontSize: 10 }}
            >
              Retry Connection
            </button>
          </div>
        </div>
      </ArcadeLayout>
    );
  }

  return (
    <ArcadeLayout customBreadcrumb={breadcrumbNav}>
      {/* Toast Banner */}
      {notification && (
        <div
          style={{
            position: 'fixed',
            top: 75,
            right: 24,
            zIndex: 100,
            padding: '10px 18px',
            borderRadius: 6,
            background: notification.type === 'success' ? '#064e3b' : '#450a0a',
            border: notification.type === 'success' ? '2px solid #22c55e' : '2px solid #ef4444',
            color: notification.type === 'success' ? '#86efac' : '#fca5a5',
            fontFamily: 'var(--font-mono)',
            fontSize: 12,
            fontWeight: 'bold',
            boxShadow: '0 8px 24px rgba(0,0,0,0.8)',
          }}
        >
          {notification.message}
        </div>
      )}

      {/* Main 3-Column Arena Grid Layout */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '320px 1fr 280px',
          height: 'calc(100vh - 75px)',
          padding: '12px 16px',
          gap: 14,
          overflow: 'hidden',
          boxSizing: 'border-box',
        }}
      >
        {/* Column 1: Problem Statement Panel (Left) */}
        <div style={{ height: '100%', overflow: 'hidden' }}>
          <ProblemPanel
            question={currentQuestion}
            submissions={submissions}
            onReloadCode={handleReloadCode}
          />
        </div>

        {/* Column 2: Code Editor & Output Console (Center) */}
        <div
          style={{
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
            overflow: 'hidden',
          }}
        >
          {/* Top: Editor */}
          <div style={{ flex: 1, minHeight: 0 }}>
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

          {/* Bottom: Console Output */}
          <div style={{ height: 160 }}>
            <ConsoleOutput
              runResult={runResult}
              submissionResult={submissionResult}
              isRunning={isRunning}
              isSubmitting={isSubmitting}
              lastAction={lastAction}
            />
          </div>
        </div>

        {/* Column 3: Test Cases & Result Panel (Right) */}
        <div style={{ height: '100%', overflow: 'hidden' }}>
          <TestCasesResultPanel
            runResult={runResult}
            submissionResult={submissionResult}
            lastAction={lastAction}
            sampleTestCases={currentQuestion?.sampleTestCases || []}
          />
        </div>
      </div>
    </ArcadeLayout>
  );
}
