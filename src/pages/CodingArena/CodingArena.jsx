import { useState } from 'react';

import ArenaHeader from '../../components/coding/ArenaHeader';
import ProblemPanel from '../../components/coding/ProblemPanel';
import EditorPanel from '../../components/coding/EditorPanel';
import ResultPanel from '../../components/coding/ResultPanel';

const STARTER_CODE = `function twoSum(nums, target) {
  // Write your solution here
}`;

function CodingArena() {
  const [code, setCode] = useState(STARTER_CODE);

  return (
    <main>
      <ArenaHeader />
      <ProblemPanel />

      <EditorPanel
        code={code}
        onCodeChange={setCode}
        onReset={() => setCode(STARTER_CODE)}
      />

      <ResultPanel />
    </main>
  );
}

export default CodingArena;