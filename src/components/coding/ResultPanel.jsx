function ResultPanel({ result }) {
    return (
      <section>
        <h2>Console / Results</h2>
  
        {!result && <p>Run your code to see the results.</p>}
  
        {result && (
          <div>
            <p>Status: {result.status}</p>
            <p>Message: {result.message}</p>
            <p>Output: {result.output}</p>
          </div>
        )}
      </section>
    );
  }
  
  export default ResultPanel;