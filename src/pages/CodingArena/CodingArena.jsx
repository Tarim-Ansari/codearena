import ArenaHeader from '../../components/coding/ArenaHeader';
import ProblemPanel from '../../components/coding/ProblemPanel';
import EditorPanel from '../../components/coding/EditorPanel';
import ResultPanel from '../../components/coding/ResultPanel';

function CodingArena() {
  return (
    <main>
      <ArenaHeader />

      <div>
        <ProblemPanel />
        <EditorPanel />
      </div>

      <ResultPanel />
    </main>
  );
}

export default CodingArena;