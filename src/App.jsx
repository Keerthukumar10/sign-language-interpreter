import { useState } from "react";
import VideoUploader from "./components/VideoUploader";
import ResultDisplay from "./components/ResultDisplay";
import LoadingSpinner from "./components/LoadingSpinner";
import { interpretSignLanguage } from "./services/geminiService";
import "./App.css";

export default function App() {
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleInterpret = async () => {
    if (!selectedVideo) return;
    setIsLoading(true);
    setResult(null);
    setError(null);
    try {
      const text = await interpretSignLanguage(selectedVideo);
      setResult(text);
    } catch (err) {
      console.error(err);
      setError(err.message || "Something went wrong. Check your API key and try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="app">
      <header>
        <h1>🤟 SignSpeak</h1>
        <p>Upload a sign language video and get instant text interpretation</p>
      </header>

      <main>
        <VideoUploader onVideoSelect={setSelectedVideo} isLoading={isLoading} />

        {selectedVideo && !isLoading && (
          <button className="interpret-btn" onClick={handleInterpret}>
            ✨ Interpret Sign Language
          </button>
        )}

        {isLoading && <LoadingSpinner />}

        <ResultDisplay result={result} error={error} />
      </main>

      <footer>
        <p>Powered by Gemini 1.5 Flash · No GPU required</p>
      </footer>
    </div>
  );
}