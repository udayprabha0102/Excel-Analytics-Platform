import React, { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import api from "../services/api";

export default function FileUpload() {
  const [file, setFile] = useState(null);
  const [msg, setMsg] = useState("");

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!file) return setMsg("⚠️ Please choose a file to upload!");

    const fd = new FormData();
    fd.append("file", file);

    try {
      const res = await api.post("/upload", fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      alert("✅ File uploaded successfully!");
      setMsg(res.data.msg || "Upload successful! 🎉");
      setFile(null);
    } catch (err) {
      console.error("Upload failed:", err.response || err);
      alert("❌ Upload failed. Please try again.");
      setMsg("Upload failed. ❌");
    }
  };

  return (
    <div className="file-upload-container">
      <Sidebar />
      <div className="file-upload-main">
        <Navbar />
        <div className="upload-wrapper">
          <h2>📂 Upload Your File</h2>
          <p className="upload-subtitle">
            Easily upload your documents, images, or PDFs to analyze and track your files.
          </p>

          <form className="upload-form" onSubmit={onSubmit}>
            <label className="file-label">
              {file ? `📄 Selected: ${file.name}` : "Click here or drag a file to upload"}
              <input
                type="file"
                onChange={(e) => setFile(e.target.files[0])}
                className="file-input"
              />
            </label>

            <button type="submit" className="upload-button">
              🚀 Upload Now
            </button>

            {msg && <p className="upload-msg">{msg}</p>}
          </form>
        </div>
      </div>

      {/* Internal CSS */}
      <style>{`
        .file-upload-container {
          display: flex;
          flex-wrap: wrap;
        }
        .file-upload-main {
          flex-grow: 1;
          min-height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 20px;
          background: #f5f7fa;
          transition: all 0.3s ease;
        }
        .upload-wrapper {
          width: 100%;
          max-width: 500px;
          text-align: center;
        }
        h2 {
          color: #1e293b;
          margin-bottom: 10px;
        }
        .upload-subtitle {
          color: #555;
          margin-bottom: 20px;
          font-size: 15px;
        }
        .upload-form {
          background: #fff;
          padding: 25px;
          border-radius: 12px;
          box-shadow: 0 6px 20px rgba(0,0,0,0.1);
          display: flex;
          flex-direction: column;
          gap: 15px;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .upload-form:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 24px rgba(0,0,0,0.15);
        }
        .file-label {
          display: block;
          padding: 15px;
          border: 2px dashed #d1d5db;
          border-radius: 8px;
          text-align: center;
          color: #374151;
          cursor: pointer;
          transition: background 0.3s, border-color 0.3s, color 0.3s;
        }
        .file-label:hover {
          background: #f3f4f6;
          border-color: #2563eb;
          color: #1e40af;
        }
        .file-input {
          display: none;
        }
        .upload-button {
          padding: 12px 20px;
          border: none;
          border-radius: 8px;
          background: #1e40af;
          color: white;
          font-weight: bold;
          cursor: pointer;
          transition: background 0.3s, transform 0.2s;
        }
        .upload-button:hover {
          background: #1e40af;
          transform: scale(1.05);
        }
        .upload-msg {
          font-weight: 500;
          color: #374151;
          transition: color 0.3s;
        }
        @media (max-width: 768px) {
          .upload-wrapper {
            padding: 0 10px;
          }
          .upload-form {
            padding: 20px;
          }
        }
      `}</style>
    </div>
  );
}
