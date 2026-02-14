import { useState } from "react";

function ImportData() {
  const [files, setFiles] = useState([]);

  const handleFileChange = (event) => {
    const selectedFiles = Array.from(event.target.files);
    setFiles((prev) => [...prev, ...selectedFiles]);
  };

  return (
    <div className="page-container">
      <h1 className="page-title">Import Qualitative Data</h1>

      <div className="upload-card">
        <label className="drop-zone">
          <input
            type="file"
            multiple
            onChange={handleFileChange}
            hidden
          />
          <p>Drag & Drop files here</p>
          <span>or click to browse</span>
        </label>
      </div>

      {files.length > 0 && (
        <div className="file-list">
          <h3>Uploaded Files</h3>
          <ul>
            {files.map((file, index) => (
              <li key={index}>{file.name}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default ImportData;
