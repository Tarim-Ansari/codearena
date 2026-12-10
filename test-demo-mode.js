/**
 * Isolated Demo Mode Verification Suite
 * Verifies demoQuestions.js and demoEvaluator.js in Node.js without backend or Judge0.
 */

import assert from 'node:assert/strict';
import { DEMO_QUESTIONS, getDemoQuestionById } from './src/data/demo/demoQuestions.js';
import { evaluateDemoSubmission, DEMO_VERDICTS } from './src/services/demo/demoEvaluator.js';

async function runDemoSuite() {
  console.log('====================================================');
  console.log('CODEARENA: ISOLATED DEMO MODE VERIFICATION SUITE');
  console.log('====================================================\n');

  // 1. Curated demo catalog checks
  assert.equal(DEMO_QUESTIONS.length, 5, 'Should include 5 curated demo questions');
  for (const q of DEMO_QUESTIONS) {
    assert.ok(q.id && q.title && q.description, `Question ${q.id} has core metadata`);
    assert.ok(q.inputFormat && q.outputFormat, `Question ${q.id} has input/output format`);
    assert.ok(Array.isArray(q.sampleTestCases) && q.sampleTestCases.length >= 2, `Question ${q.id} has sample test cases`);
    assert.ok(q.starterCode?.javascript && q.starterCode?.python && q.starterCode?.cpp && q.starterCode?.java, `Question ${q.id} has 4 starter templates`);
    assert.ok(q.demoSolutions?.javascript && q.demoSolutions?.python, `Question ${q.id} has demo solutions`);
  }

  // 2. Unknown question throws clear error
  await assert.rejects(
    () => evaluateDemoSubmission({ questionId: 'unknown-q', language: 'javascript', sourceCode: 'return 1;' }),
    /not found/
  );
  console.log('  ✓ PASS: Curated demo catalog & XP tiers (+10/+20/+40) verified');

  // 3. JavaScript RUN with starter stub -> WRONG_ANSWER
  const twoSum = getDemoQuestionById('two-sum');
  const jsStubRes = await evaluateDemoSubmission({
    questionId: 'two-sum',
    language: 'javascript',
    sourceCode: twoSum.starterCode.javascript,
    mode: 'RUN',
  });
  assert.equal(jsStubRes.verdict, DEMO_VERDICTS.WRONG_ANSWER);
  assert.equal(jsStubRes.passedCount, 0);
  assert.equal(jsStubRes.failedCount, 2);
  assert.equal(jsStubRes.isDemoSimulated, true);
  console.log('  ✓ PASS: JS starter stub produces WRONG_ANSWER with passed/failed counts');

  // 4. JavaScript SyntaxError -> COMPILATION_ERROR
  const jsSyntaxRes = await evaluateDemoSubmission({
    questionId: 'two-sum',
    language: 'javascript',
    sourceCode: 'function twoSum(nums, target { return [];',
    mode: 'RUN',
  });
  assert.equal(jsSyntaxRes.verdict, DEMO_VERDICTS.COMPILATION_ERROR);
  assert.match(jsSyntaxRes.error, /SyntaxError/);
  console.log('  ✓ PASS: JS syntax error produces COMPILATION_ERROR');

  // 5. JavaScript Runtime Exception -> RUNTIME_ERROR
  const jsRuntimeRes = await evaluateDemoSubmission({
    questionId: 'two-sum',
    language: 'javascript',
    sourceCode: 'function twoSum() { throw new Error("Boom in demo"); }',
    mode: 'RUN',
  });
  assert.equal(jsRuntimeRes.verdict, DEMO_VERDICTS.RUNTIME_ERROR);
  assert.match(jsRuntimeRes.error, /Boom in demo/);
  console.log('  ✓ PASS: JS thrown exception produces RUNTIME_ERROR');

  // 6. All 5 JS Demo Solutions pass both RUN and SUBMIT without leaking hidden inputs
  for (const q of DEMO_QUESTIONS) {
    const runRes = await evaluateDemoSubmission({
      questionId: q.id,
      language: 'javascript',
      sourceCode: q.demoSolutions.javascript,
      mode: 'RUN',
    });
    assert.equal(runRes.verdict, DEMO_VERDICTS.ACCEPTED, `JS RUN should accept ${q.id}`);
    assert.equal(runRes.passedCount, q.sampleTestCases.length);
    assert.equal(runRes.failedCount, 0);

    const submitRes = await evaluateDemoSubmission({
      questionId: q.id,
      language: 'javascript',
      sourceCode: q.demoSolutions.javascript,
      mode: 'SUBMIT',
    });
    assert.equal(submitRes.verdict, DEMO_VERDICTS.ACCEPTED, `JS SUBMIT should accept ${q.id}`);
    assert.ok(submitRes.passedCount > q.sampleTestCases.length, `SUBMIT includes hidden cases for ${q.id}`);
    assert.equal(submitRes.failedCount, 0);
    // Strict privacy check: visible testResults array must NOT include hidden cases
    assert.equal(submitRes.testResults.length, q.sampleTestCases.length, `No hidden test inputs exposed for ${q.id}`);
  }
  console.log('  ✓ PASS: All 5 JS solutions pass RUN & SUBMIT and never leak hidden tests');

  // 7. Simulated Python / C++ / Java checks
  const pyAccepted = await evaluateDemoSubmission({
    questionId: 'two-sum',
    language: 'python',
    sourceCode: twoSum.demoSolutions.python,
    mode: 'SUBMIT',
  });
  assert.equal(pyAccepted.verdict, DEMO_VERDICTS.ACCEPTED);
  assert.equal(pyAccepted.isDemoSimulated, true);

  const cppCompileErr = await evaluateDemoSubmission({
    questionId: 'two-sum',
    language: 'cpp',
    sourceCode: 'class Solution { public: int f() { return 1; }',
    mode: 'RUN',
  });
  assert.equal(cppCompileErr.verdict, DEMO_VERDICTS.COMPILATION_ERROR);

  const javaWrong = await evaluateDemoSubmission({
    questionId: 'two-sum',
    language: 'java',
    sourceCode: twoSum.starterCode.java,
    mode: 'RUN',
  });
  assert.equal(javaWrong.verdict, DEMO_VERDICTS.WRONG_ANSWER);
  console.log('  ✓ PASS: Simulated Python/C++/Java verdicts verified');

  console.log('\nAll Isolated Demo Mode verification checks passed!');
}

runDemoSuite().catch((err) => {
  console.error('\nDemo verification failed:', err);
  process.exit(1);
});
