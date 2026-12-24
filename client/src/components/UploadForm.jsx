import "../styles/UploadForm.css";
import { useState } from "react";

function UploadForm() {
  const [files, setFiles] = useState([]);

  function handleFileChange(event) {
    const selectedFiles = Array.from(event.target.files);

    const validFiles = selectedFiles.filter((file) => {
      return (
        file.type === "application/pdf" ||
        file.type.startsWith("image/")
      );
    });

    setFiles((previousFiles) => [
      ...previousFiles,
      ...validFiles,
    ]);
  }

    function removeFile(indexToRemove) {
        setFiles((previousFiles) =>
        previousFiles.filter((_, index) => index !== indexToRemove)
  );
}


  return (
    <section className="upload-section">
      <div className="upload-heading">
        <h2>Upload Your Documents</h2>
        <p>Select PDFs or photos for printing.</p>
      </div>

      <div className="upload-box">
        <input
          type="file"
          accept=".pdf,image/*"
          multiple
          onChange={handleFileChange}
        />

        <p>Choose PDF files or photos</p>
        <small>PDF, JPG, PNG and other image formats</small>
      </div>

      
<div className="file-list">
  {files.map((file, index) => (
    <div className="file-item" key={`${file.name}-${index}`}>
      <div>
        <strong>{file.name}</strong>

        <small>
          {file.type === "application/pdf" ? "PDF" : "Image"}
          {" · "}
          {(file.size / 1024).toFixed(1)} KB
        </small>
      </div>

      <button
        type="button"
        onClick={() => removeFile(index)}
      >
        Remove
      </button>
    </div>
  ))}
</div>

    </section>
  );
}

export default UploadForm;
