import { useRef, useState } from "react";

export default function VideoUploader({ onVideoSelect, isLoading }) {
  const [dragOver, setDragOver] = useState(false);
  const [preview, setPreview] = useState(null);
  const [fileName, setFileName] = useState("");
  const inputRef = useRef();

  const handleFile = (file) => {
    if (!file || !file.type.startsWith("video/")) {
      alert("Please upload a valid video file.");
      return;
    }
    if (file.size > 20 * 1024 * 1024) {
      alert("File too large. Please upload a video under 20MB.");
      return;
    }
    setFileName(file.name);
    setPreview(URL.createObjectURL(file));
    onVideoSelect(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    handleFile(file);
  };

  return (
    <div className="uploader-section">
      <div
        className={`drop-zone ${dragOver ? "drag-over" : ""} ${preview ? "has-preview" : ""}`}
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        onClick={() => !isLoading && inputRef.current.click()}
      >
        {preview ? (
          <div className="preview-container">
            <video src={preview} controls className="video-preview" />
            <p className="file-name">📹 {fileName}</p>
            <span className="change-hint">Click to change video</span>
          </div>
        ) : (
          <div className="drop-placeholder">
            <div className="upload-icon">🤟</div>
            <h3>Drop your sign language video here</h3>
            <p>or click to browse</p>
            <span className="file-hint">MP4, MOV, WEBM · Max 20MB</span>
          </div>
        )}
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="video/*"
        hidden
        onChange={(e) => handleFile(e.target.files[0])}
      />
    </div>
  );
}