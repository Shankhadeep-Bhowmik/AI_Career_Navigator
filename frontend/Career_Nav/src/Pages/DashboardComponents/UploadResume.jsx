import { useState, useRef } from "react";
import "./UploadResume.css";
import LeftNavBar from "./LeftNavBar";

const UploadResume = () => {
  // Stores the selected PDF/DOCX file
  const [file, setFile] = useState(null);
  // Highlights the drop box while dragging a file over it
  const [isDragging, setIsDragging] = useState(false);
  // Stores validation or status messages
  const [statusMsg, setStatusMsg] = useState("");
  // Reference to the hidden <input type="file" />
  const fileInputRef = useRef(null);

  // Validates file type (PDF, DOC, DOCX) and size (max 5MB)
  const handleFileSelect = (selectedFile) => {
    if (!selectedFile) return;

    const allowedTypes = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ];

    if (!allowedTypes.includes(selectedFile.type)) {
      setStatusMsg("Please upload a PDF, DOC, or DOCX file.");
      setFile(null);
      return;
    }

    if (selectedFile.size > 5 * 1024 * 1024) {
      setStatusMsg("File size must be under 5MB.");
      setFile(null);
      return;
    }

    setFile(selectedFile);
    setStatusMsg("");
  };

  // Fires while a file is dragged over the drop zone
  const handleDragOver = (e) => {
    e.preventDefault(); // Required so browser allows dropping
    setIsDragging(true);
  };

  // Fires when the dragged file leaves the drop zone
  const handleDragLeave = () => {
    setIsDragging(false);
  };

  // Fires when the user drops the file into the box
  const handleDrop = (e) => {
    e.preventDefault(); // Prevents browser from opening the PDF in a new tab
    setIsDragging(false);
    const droppedFile = e.dataTransfer.files[0];
    handleFileSelect(droppedFile);
  };

  // Fires when the "Upload Resume" button is clicked
  const handleUpload = () => {
    if (!file) {
      setStatusMsg("Please select or drop a resume first.");
      return;
    }

    // Later, send `formData` to your backend API using fetch/axios
    const formData = new FormData();
    formData.append("resume", file);

    setStatusMsg(`Ready to upload: ${file.name}`);
  };

  return (
    <div className="resumeContainer">
      <LeftNavBar />

      <div className="resumeBox">
        <h2 className="resumeTitle">Upload Resume</h2>
        <p className="resumeSubtitle">
          Drag and drop your resume below or browse from your device (PDF, DOC, DOCX • Max 5MB)
        </p>

        {/* Drag and Drop Area */}
        <div
          className={`resumeUpload ${isDragging ? "dragging" : ""}`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current.click()}
        >
          {/* Hidden native file input */}
          <input
            type="file"
            ref={fileInputRef}
            accept=".pdf,.doc,.docx"
            className="hiddenInput"
            onChange={(e) => handleFileSelect(e.target.files[0])}
          />

          <div className="uploadIcon">📄</div>

          {file ? (
            <div className="fileInfo">
              <p className="fileName">{file.name}</p>
              <span className="fileSize">
                {(file.size / 1024).toFixed(1)} KB • Click or drop to replace
              </span>
            </div>
          ) : (
            <div className="uploadPrompt">
              <p className="promptMain">Drag & drop your resume here</p>
              <span className="promptSub">or click anywhere in this box to browse</span>
            </div>
          )}
        </div>

        {/* Feedback / Error Message */}
        {statusMsg && <p className="statusMsg">{statusMsg}</p>}

        {/* Action Buttons */}
        <div className="resumeActions">
          {file && (
            <button
              type="button"
              className="clearBtn"
              onClick={() => {
                setFile(null);
                setStatusMsg("");
              }}
            >
              Remove
            </button>
          )}

          <button
            type="button"
            className="uploadBtn"
            onClick={handleUpload}
          >
            Upload Resume
          </button>
        </div>
      </div>
    </div>
  );
};

export default UploadResume;
