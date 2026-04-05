export default function ResultDisplay({ result, error }) {
  if (error) {
    return (
      <div className="result-box error-box">
        <h3>❌ Error</h3>
        <p>{error}</p>
      </div>
    );
  }

  if (!result) return null;

  // Parse the result into sections
  const lines = result.split("\n").filter(Boolean);

  return (
    <div className="result-box">
      <h3>📝 Interpretation Result</h3>
      <div className="result-content">
        {lines.map((line, i) => {
          const isBold = line.startsWith("**");
          const cleaned = line.replace(/\*\*/g, "");
          return (
            <p key={i} className={isBold ? "result-label" : "result-text"}>
              {cleaned}
            </p>
          );
        })}
      </div>
      <button className="copy-btn" onClick={() => navigator.clipboard.writeText(result)}>
        📋 Copy Result
      </button>
    </div>
  );
}