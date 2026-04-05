export default function LoadingSpinner() {
  return (
    <div className="loading-container">
      <div className="spinner"></div>
      <p>Interpreting sign language...</p>
      <small>This may take 10–30 seconds</small>
    </div>
  );
}