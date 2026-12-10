import { useState, useMemo, useCallback } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import ArcadeLayout from '../../layouts/ArcadeLayout';
import ProblemPanel from '../../components/coding/ProblemPanel';
import EditorPanel from '../../components/coding/EditorPanel';
import {
  DemoConsoleOutput,
  DemoTestCasesResultPanel,
} from '../../components/demo/DemoResultPanel';
import { DEMO_QUESTIONS, getDemoQuestionById } from '../../data/demo/demoQuestions';
import { evaluateDemoSubmission } from '../../services/demo/demoEvaluator';
import { useDemo } from '../../context/DemoContext';
import {
  ArrowLeft,
  FlaskConical,
  Sparkles,
  Trophy,
  RotateCcw,
} from 'lucide-react';
import '../../styles/arcade.css';

export default function DemoCodingArena() {
  const { questionId: routeQuestionId } = useParams();
  const navigate = useNavigate();
  const {
    student,
    submissions,
    codeCache,
    updateCachedCode,
    recordDemoSubmission,
    resetDemo,
  } = useDemo();

  const targetId = routeQuestionId || DEMO_QUESTIONS[0].id;
  const question = useMemo(() => getDemoQuestionById(targetId), [targetId]);

  const [language, setLanguage] = useState('javascript');
  const [isRunning, setIsRunning] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState(null);
  const [lastXpSummary, setLastXpSummary] = useState(null);
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, type = 'info') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4500);
  }, []);

  const currentCodeKey = `${question?.id || 'none'}_${language}`;
  const activeCode = useMemo(() => {
    if (!question) return '';
    if (codeCache[currentCodeKey] !== undefined) {
      return codeCache[currentCodeKey];
    }
    return question.starterCode?.[language] || '';
  }, [codeCache, currentCodeKey, question, language]);

  const problemSubmissions = useMemo(() => {
    if (!question) return [];
    return submissions.filter((s) => s.questionId === question.id);
  }, [submissions, question]);

  const handleCodeChange = (newCode) => {
    if (!question) return;
    updateCachedCode(question.id, language, newCode ?? '');
  };

  const handleResetCode = () => {
    if (!question) return;
    const starter = question.starterCode?.[language] || '';
    updateCachedCode(question.id, language, starter);
    setResult(null);
    setLastXpSummary(null);
    showToast('Editor reset to starter template.', 'info');
  };

  const handleFillDemoSolution = () => {
    if (!question) return;
    const solution = question.demoSolutions?.[language];
    if (solution) {
      updateCachedCode(question.id, language, solution);
      showToast(`Loaded sample ${language.toUpperCase()} solution into Monaco Editor.`, 'info');
    }
  };

  const handleReloadCode = (savedCode, savedLang) => {
    if (!question) return;
    const targetLang = savedLang || language;
    if (targetLang !== language) {
      setLanguage(targetLang);
    }
    updateCachedCode(question.id, targetLang, savedCode);
    showToast('Loaded past demo submission into editor.', 'info');
  };

  const handleRun = useCallback(async () => {
    if (!question || isRunning || isSubmitting) return;
    setIsRunning(true);
    setLastXpSummary(null);

    try {
      const evalRes = await evaluateDemoSubmission({
        questionId: question.id,
        language,
        sourceCode: activeCode,
        mode: 'RUN',
      });
      setResult(evalRes);

      if (evalRes.verdict === 'ACCEPTED') {
        showToast(
          `DEMO Sample Tests Passed (${evalRes.passedCount}/${evalRes.totalCount})!`,
          'success'
        );
      } else {
        showToast(`DEMO Run: ${evalRes.verdict.replace(/_/g, ' ')}`, 'warning');
      }
    } catch (err) {
      showToast(err.message || 'Demo evaluation failed', 'error');
    } finally {
      setIsRunning(false);
    }
  }, [question, isRunning, isSubmitting, language, activeCode, showToast]);

  const handleSubmit = useCallback(async () => {
    if (!question || isRunning || isSubmitting) return;
    setIsSubmitting(true);

    try {
      const evalRes = await evaluateDemoSubmission({
        questionId: question.id,
        language,
        sourceCode: activeCode,
        mode: 'SUBMIT',
      });
      setResult(evalRes);

      const summary = recordDemoSubmission(evalRes, activeCode);
      setLastXpSummary(summary);

      if (evalRes.verdict === 'ACCEPTED') {
        const achText =
          summary.newlyUnlocked.length > 0
            ? ` • Unlocked: ${summary.newlyUnlocked.map((a) => a.title).join(', ')}`
            : '';
        if (summary.xpAwarded > 0) {
          showToast(
            `DEMO ACCEPTED! +${summary.xpAwarded} Demo XP${summary.leveledUp ? ' (LEVEL UP!)' : ''}${achText}`,
            'success'
          );
        } else {
          showToast('DEMO ACCEPTED! Already solved in this demo session (+0 duplicate XP).', 'success');
        }
      } else {
        showToast(`DEMO Verdict: ${evalRes.verdict.replace(/_/g, ' ')}`, 'warning');
      }
    } catch (err) {
      showToast(err.message || 'Demo submission failed', 'error');
    } finally {
      setIsSubmitting(false);
    }
  }, [question, isRunning, isSubmitting, language, activeCode, recordDemoSubmission, showToast]);

  const breadcrumbNav = (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', justifyContent: 'center' }}>
      <Link
        to="/demo"
        className="btn-arcade btn-arcade-brown"
        style={{ fontSize: 9, padding: '6px 12px' }}
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Demo Arena</span>
      </Link>

      {/* Quick Problem Switcher */}
      <select
        value={question?.id || ''}
        onChange={(e) => {
          setResult(null);
          setLastXpSummary(null);
          navigate(`/demo/coding/${e.target.value}`);
        }}
        className="rpg-select"
        style={{ fontSize: 10, padding: '5px 10px' }}
        aria-label="Switch Demo Problem"
      >
        {DEMO_QUESTIONS.map((q) => (
          <option key={q.id} value={q.id}>
            {q.title} ({q.difficulty} • +{q.xp} XP)
          </option>
        ))}
      </select>

      <Link
        to="/demo/leaderboard"
        className="btn-arcade btn-arcade-gold"
        style={{ fontSize: 8, padding: '6px 10px' }}
      >
        <Trophy className="w-3 h-3" />
        <span>Rank #{student.globalRank}</span>
      </Link>
    </div>
  );

  if (!question) {
    return (
      <ArcadeLayout demoConfig={{ student, onResetDemo: resetDemo }} customBreadcrumb={breadcrumbNav}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '75vh', padding: 20 }}>
          <div className="rpg-panel-gold" style={{ padding: 28, maxWidth: 440, textAlign: 'center' }}>
            <h3 style={{ fontFamily: 'var(--font-pixel)', fontSize: 12, color: '#f87171', marginBottom: 10 }}>
              Demo Problem Not Found
            </h3>
            <p style={{ fontSize: 12, color: '#94a3b8', marginBottom: 18 }}>
              No curated demo problem matches &quot;{targetId}&quot;.
            </p>
            <Link to="/demo" className="btn-arcade btn-arcade-green" style={{ fontSize: 10 }}>
              Back to Demo Catalogue
            </Link>
          </div>
        </div>
      </ArcadeLayout>
    );
  }

  return (
    <ArcadeLayout demoConfig={{ student, onResetDemo: resetDemo }} customBreadcrumb={breadcrumbNav}>
      {/* Floating Demo Toast */}
      {toast && (
        <div
          style={{
            position: 'fixed',
            top: 76,
            right: 24,
            zIndex: 100,
            padding: '10px 16px',
            borderRadius: 6,
            background: toast.type === 'success' ? '#064e3b' : toast.type === 'info' ? '#1e1b4b' : '#450a0a',
            border:
              toast.type === 'success'
                ? '2px solid #22c55e'
                : toast.type === 'info'
                ? '2px solid #8b5cf6'
                : '2px solid #ef4444',
            color:
              toast.type === 'success'
                ? '#86efac'
                : toast.type === 'info'
                ? '#ddd6fe'
                : '#fca5a5',
            fontFamily: 'var(--font-mono)',
            fontSize: 12,
            fontWeight: 'bold',
            boxShadow: '0 8px 24px rgba(0,0,0,0.85)',
          }}
        >
          {toast.message}
        </div>
      )}

      {/* Demo Sandbox Notice Bar */}
      <div
        style={{
          margin: '8px 16px 0',
          padding: '7px 14px',
          background: 'rgba(91, 33, 182, 0.22)',
          border: '1px solid #7c3aed',
          borderRadius: 6,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 10,
          flexWrap: 'wrap',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 11, fontFamily: 'var(--font-mono)', color: '#ddd6fe' }}>
          <FlaskConical className="w-4 h-4 text-purple-300" />
          <span>
            <strong>DEMO / SIMULATED MODE:</strong> JS runs in local browser sandbox; Python/C++/Java are simulated without Judge0.
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <button
            type="button"
            onClick={handleFillDemoSolution}
            className="btn-arcade btn-arcade-blue"
            style={{ fontSize: 8, padding: '5px 10px' }}
            title="Populate a sample working solution into Monaco Editor for demonstration"
          >
            <Sparkles className="w-3 h-3" />
            <span>Fill Sample Solution</span>
          </button>

          <button
            type="button"
            onClick={() => {
              resetDemo();
              setResult(null);
              setLastXpSummary(null);
              showToast('Demo XP, history, and editor state reset.', 'info');
            }}
            className="btn-arcade btn-arcade-brown"
            style={{ fontSize: 8, padding: '5px 10px' }}
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset All Demo Progress</span>
          </button>
        </div>
      </div>

      {/* Responsive 3-Column Arena Workspace */}
      <div className="demo-arena-grid">
        {/* Left Panel: Problem Statement, I/O Format, Constraints, Examples, Sample Cases */}
        <div className="demo-arena-col">
          <ProblemPanel
            question={question}
            submissions={problemSubmissions}
            onReloadCode={handleReloadCode}
            showSampleTestCases
          />
        </div>

        {/* Center/Right Panel: Existing Monaco Editor + Demo Output Console */}
        <div className="demo-arena-editor-col">
          <div style={{ flex: 1, minHeight: 340 }}>
            <EditorPanel
              code={activeCode}
              language={language}
              onLanguageChange={(nextLang) => {
                setLanguage(nextLang);
                setResult(null);
              }}
              onCodeChange={handleCodeChange}
              onReset={handleResetCode}
              onRun={handleRun}
              onSubmit={handleSubmit}
              isRunning={isRunning}
              isSubmitting={isSubmitting}
              showCustomInput={false}
              onToggleCustomInput={() =>
                showToast('Custom stdin is disabled in Demo Mode; sample cases run automatically.', 'info')
              }
            />
          </div>

          <div style={{ height: 170, minHeight: 150 }}>
            <DemoConsoleOutput
              result={result}
              isRunning={isRunning}
              isSubmitting={isSubmitting}
            />
          </div>
        </div>

        {/* Right Panel: Sample Test Cases & Demo Verdict Card */}
        <div className="demo-arena-col">
          <DemoTestCasesResultPanel
            result={result}
            sampleTestCases={question.sampleTestCases || []}
            lastXpSummary={lastXpSummary}
          />
        </div>
      </div>
    </ArcadeLayout>
  );
}
