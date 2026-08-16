import { useState } from 'react';

import ArenaHeader from '../../components/coding/ArenaHeader';
import ProblemPanel from '../../components/coding/ProblemPanel';
import EditorPanel from '../../components/coding/EditorPanel';
import ResultPanel from '../../components/coding/ResultPanel';
import { runCode } from '../../services/coding/codingService';

const STARTER_CODE = `function twoSum(nums, target) {
  // Write your solution here
}`;

function CodingArena() {
  const [code, setCode] = useState(STARTER_CODE);
  const [result, setResult] = useState(null);
  const [isRunning, setIsRunning] = useState(false);

  const handleRun = async () => {
    setIsRunning(true);
    setResult(null);

    try {
      const executionResult = await runCode({
        code,
        language: 'javascript',
      });

      setResult(executionResult);
    } finally {
      setIsRunning(false);
    }
  };

  return (
    <main>
      <ArenaHeader />
      <ProblemPanel />

      <EditorPanel
        code={code}
        onCodeChange={setCode}
        onReset={() => setCode(STARTER_CODE)}
        onRun={handleRun}
        isRunning={isRunning}
      />

      <ResultPanel result={result} />
    </main>
  );
}

export default CodingArena;